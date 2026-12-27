// backend/config/db.js
// PostgreSQL Connection Pool (Railway Postgres / Local Postgres)
// Provides a MySQL2-compatible query/execute interface ([rows, meta]) with automatic ? -> $1 conversion
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });
const { Pool } = require("pg");

const connectionString = process.env.DATABASE_URL || process.env.DATABASE_PUBLIC_URL;
const isLocal =
  !connectionString ||
  connectionString.includes("localhost") ||
  connectionString.includes("127.0.0.1") ||
  connectionString.includes(".railway.internal");

const pgPool = new Pool({
  connectionString,
  ssl: isLocal ? false : { rejectUnauthorized: false },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

// Convert positional `?` placeholders (outside single-quoted strings) to `$1, $2, ...`
function convertPlaceholders(sql) {
  let idx = 0;
  let inSingleQuote = false;
  let out = "";
  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'" && sql[i - 1] !== "\\") {
      inSingleQuote = !inSingleQuote;
      out += ch;
    } else if (ch === "?" && !inSingleQuote) {
      idx += 1;
      out += `$${idx}`;
    } else {
      out += ch;
    }
  }
  return out;
}

function normalizeResult(sql, pgRes) {
  const trimmed = sql.trim().toUpperCase();
  if (trimmed.startsWith("SELECT") || trimmed.startsWith("WITH") || trimmed.startsWith("SHOW")) {
    return [pgRes.rows, pgRes.fields];
  }
  const meta = {
    affectedRows: pgRes.rowCount || 0,
    insertId: pgRes.rows && pgRes.rows[0] && pgRes.rows[0].id ? pgRes.rows[0].id : null,
    rows: pgRes.rows || [],
  };
  return [meta, pgRes.fields];
}

async function runQuery(client, sql, params = []) {
  let converted = convertPlaceholders(sql);
  const upper = converted.trim().toUpperCase();

  // Auto-append RETURNING id on simple INSERT statements so insertId works seamlessly
  if (
    upper.startsWith("INSERT INTO") &&
    !upper.includes("RETURNING") &&
    !upper.includes("PLATFORM_SETTINGS")
  ) {
    converted = converted.replace(/;\s*$/, "") + " RETURNING id";
  }

  try {
    const res = await client.query(converted, params);
    return normalizeResult(converted, res);
  } catch (err) {
    // Retry without RETURNING id if table has no `id` column
    if (err.code === "42703" && converted.endsWith(" RETURNING id")) {
      const fallbackSql = converted.slice(0, -" RETURNING id".length);
      const res = await client.query(fallbackSql, params);
      return normalizeResult(fallbackSql, res);
    }
    throw err;
  }
}

const pool = {
  query: (sql, params = []) => runQuery(pgPool, sql, params),
  execute: (sql, params = []) => runQuery(pgPool, sql, params),
  raw: (sql, params = []) => pgPool.query(sql, params),
  getConnection: async () => {
    const client = await pgPool.connect();
    return {
      query: (sql, params = []) => runQuery(client, sql, params),
      execute: (sql, params = []) => runQuery(client, sql, params),
      beginTransaction: () => client.query("BEGIN"),
      commit: () => client.query("COMMIT"),
      rollback: () => client.query("ROLLBACK"),
      release: () => client.release(),
    };
  },
  end: () => pgPool.end(),
};

module.exports = pool;
