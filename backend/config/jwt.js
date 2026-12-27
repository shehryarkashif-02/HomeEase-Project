// backend/config/jwt.js
const crypto = require("crypto");

let resolvedSecret = process.env.JWT_SECRET;

if (!resolvedSecret) {
  if (process.env.NODE_ENV === "production") {
    throw new Error("FATAL: JWT_SECRET environment variable must be set in production.");
  }
  // Dev-only fallback generated per-process if JWT_SECRET is not set in .env
  console.warn("⚠️  WARNING: JWT_SECRET is not set in .env — using ephemeral development secret.");
  resolvedSecret = crypto.randomBytes(32).toString("hex");
}

module.exports = {
  JWT_SECRET: resolvedSecret,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
};
