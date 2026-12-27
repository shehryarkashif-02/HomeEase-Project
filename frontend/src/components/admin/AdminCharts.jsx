// frontend/src/components/admin/AdminCharts.jsx
// Zero-dependency Custom SVG + Framer Motion Charts (Real Data Only, Honest Empty States)
import React, { useState } from "react";
import { motion } from "framer-motion";

const PALETTE = ["#00796b", "#0d9488", "#3b82f6", "#f59e0b", "#6366f1", "#ef4444"];

function ChartEmpty({ message = "No data for the selected range." }) {
  return (
    <div style={{ padding: "40px 16px", textAlign: "center", color: "var(--adm-text-muted)", fontSize: "13px" }}>
      {message}
    </div>
  );
}

/**
 * 1. Responsive SVG Line / Area Chart (Revenue Overview, User Growth, Attendance)
 */
export function AreaLineChart({ data = [], color = "#00796b", valuePrefix = "", valueSuffix = "" }) {
  const [hoverIdx, setHoverIdx] = useState(null);
  if (!data.length) return <ChartEmpty />;

  const width = 520;
  const height = 190;
  const padX = 32;
  const padY = 24;
  const maxVal = Math.max(...data.map((d) => Number(d.value || 0)), 1);

  const points = data.map((d, idx) => {
    const x =
      data.length === 1
        ? width / 2
        : padX + (idx / (data.length - 1)) * (width - padX * 2);
    const y = height - padY - (Number(d.value || 0) / maxVal) * (height - padY * 2);
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`;

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "195px", overflow: "visible" }}>
        <defs>
          <linearGradient id={`area-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.24" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {[0, 0.5, 1].map((t) => {
          const y = height - padY - t * (height - padY * 2);
          return <line key={t} x1={padX} y1={y} x2={width - padX} y2={y} stroke="var(--adm-border)" strokeDasharray="3 3" />;
        })}

        <path d={areaPath} fill={`url(#area-${color.replace("#", "")})`} />
        <motion.path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
        />

        {points.map((p, i) => (
          <g
            key={p.label + i}
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(null)}
            style={{ cursor: "pointer" }}
          >
            <circle cx={p.x} cy={p.y} r={hoverIdx === i ? 6 : 4} fill={color} stroke="#ffffff" strokeWidth="2" />
            <text
              x={p.x}
              y={height - 4}
              textAnchor="middle"
              fontSize="10.5"
              fill="var(--adm-text-muted)"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>

      {hoverIdx !== null && points[hoverIdx] && (
        <div
          style={{
            position: "absolute",
            top: "6px",
            right: "8px",
            padding: "6px 10px",
            borderRadius: "8px",
            background: "#0f172a",
            color: "#ffffff",
            fontSize: "12px",
            fontWeight: 600,
          }}
        >
          {points[hoverIdx].label}: {valuePrefix}
          {Number(points[hoverIdx].value).toLocaleString()}
          {valueSuffix}
        </div>
      )}
    </div>
  );
}

/**
 * 2. Vertical Bar Chart (Monthly Revenue / City Performance)
 */
export function RevenueBarChart({ data = [], valuePrefix = "Rs. " }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  if (!data.length) return <ChartEmpty />;

  const maxVal = Math.max(...data.map((d) => Number(d.value ?? d.revenue ?? 0)), 1);

  return (
    <div style={{ paddingTop: "24px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))`,
          gap: "12px",
          height: "190px",
          alignItems: "end",
        }}
      >
        {data.map((item, idx) => {
          const val = Number(item.value ?? item.revenue ?? 0);
          const heightPct = Math.max(4, Math.round((val / maxVal) * 100));
          const isHovered = hoveredIdx === idx;
          return (
            <div
              key={(item.label || item.month) + idx}
              style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", height: "100%", cursor: "pointer" }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {isHovered && (
                <div
                  style={{
                    position: "absolute",
                    top: "-34px",
                    background: "#0f172a",
                    color: "#ffffff",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    fontSize: "11px",
                    whiteSpace: "nowrap",
                    zIndex: 5,
                  }}
                >
                  {valuePrefix}{val.toLocaleString()}
                </div>
              )}
              <div style={{ width: "100%", maxWidth: "36px", flex: 1, background: "var(--adm-surface-subtle)", borderRadius: "6px", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
                <motion.div
                  style={{ width: "100%", background: isHovered ? "#0d9488" : "#00796b", borderRadius: "6px 6px 2px 2px" }}
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                />
              </div>
              <span style={{ marginTop: "8px", fontSize: "11px", color: "var(--adm-text-muted)", fontWeight: 600 }}>
                {item.label || item.month}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 3. Interactive SVG Donut / Pie Chart (Roles, Services, Lifecycle, Payments, Verifications)
 */
export function ServicePieChart({ data = [], centerLabel = "Total" }) {
  const [activeIdx, setActiveIdx] = useState(null);
  const total = data.reduce((sum, d) => sum + Number(d.count || 0), 0);
  if (!data.length || total === 0) return <ChartEmpty />;

  const size = 176;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const activeItem = activeIdx !== null ? data[activeIdx] : null;

  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "18px", flexWrap: "wrap" }}>
      <div style={{ position: "relative", width: size, height: size, flexShrink: 0, margin: "0 auto" }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--adm-surface-subtle)" strokeWidth={strokeWidth} />
          {data.map((slice, idx) => {
            const count = Number(slice.count || 0);
            if (count <= 0) return null;
            const fraction = count / total;
            const dashLength = fraction * circumference;
            const dashGap = circumference - dashLength;
            const rotation = cumulative * 360 - 90;
            cumulative += fraction;
            const color = slice.color || PALETTE[idx % PALETTE.length];
            const isHighlighted = activeIdx === idx;

            return (
              <motion.circle
                key={slice.name}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={color}
                strokeWidth={isHighlighted ? strokeWidth + 4 : strokeWidth}
                strokeDasharray={`${dashLength} ${dashGap}`}
                transform={`rotate(${rotation} ${size / 2} ${size / 2})`}
                initial={{ strokeDashoffset: dashLength }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.75, delay: idx * 0.08 }}
                style={{ cursor: "pointer", opacity: activeIdx === null || isHighlighted ? 1 : 0.45 }}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
              />
            );
          })}
        </svg>

        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none", textAlign: "center" }}>
          <strong style={{ fontSize: "20px", fontWeight: 700, color: "var(--adm-text)" }}>
            {activeItem ? activeItem.count : total}
          </strong>
          <span style={{ fontSize: "11px", color: "var(--adm-text-muted)", maxWidth: "90px" }}>
            {activeItem ? activeItem.name : centerLabel}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: 1, minWidth: "140px" }}>
        {data.map((slice, idx) => {
          const pct = total > 0 ? Math.round((Number(slice.count || 0) / total) * 100) : 0;
          const color = slice.color || PALETTE[idx % PALETTE.length];
          return (
            <div
              key={slice.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "5px 8px",
                borderRadius: "6px",
                background: activeIdx === idx ? "var(--adm-surface-subtle)" : "transparent",
                cursor: "pointer",
                fontSize: "12.5px",
              }}
              onMouseEnter={() => setActiveIdx(idx)}
              onMouseLeave={() => setActiveIdx(null)}
            >
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: color, flexShrink: 0 }} />
              <span style={{ flex: 1, color: "var(--adm-text-secondary)" }}>{slice.name}</span>
              <strong style={{ color: "var(--adm-text)" }}>{slice.count} ({pct}%)</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 4. Horizontal Ranking Bars (Most Requested Services, Top Performing Employees)
 */
export function HorizontalRankingChart({ data = [], valueLabel = "" }) {
  if (!data.length) return <ChartEmpty />;
  const maxVal = Math.max(...data.map((d) => Number(d.value || 0)), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {data.map((item, idx) => {
        const pct = Math.round((Number(item.value || 0) / maxVal) * 100);
        return (
          <div key={item.label + idx}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", marginBottom: "5px" }}>
              <span style={{ fontWeight: 600, color: "var(--adm-text)" }}>
                {item.label} {item.sub && <span style={{ color: "var(--adm-text-muted)", fontWeight: 400 }}>• {item.sub}</span>}
              </span>
              <strong style={{ color: "var(--adm-accent)" }}>
                {item.value} {valueLabel}
              </strong>
            </div>
            <div style={{ height: "8px", borderRadius: "99px", background: "var(--adm-surface-subtle)", overflow: "hidden" }}>
              <motion.div
                style={{ height: "100%", borderRadius: "99px", background: PALETTE[idx % PALETTE.length] }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function StatusBreakdownBar({ segments = [] }) {
  const total = segments.reduce((sum, s) => sum + Number(s.value || 0), 0);
  if (!segments.length || total === 0) return <ChartEmpty />;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ height: "12px", borderRadius: "99px", background: "var(--adm-surface-subtle)", overflow: "hidden", display: "flex", gap: "2px" }}>
        {segments.map((seg, idx) => (
          <motion.div
            key={seg.label}
            style={{ height: "100%", background: seg.color }}
            initial={{ width: 0 }}
            animate={{ width: `${(Number(seg.value || 0) / total) * 100}%` }}
            transition={{ duration: 0.65, delay: idx * 0.08 }}
          />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: "10px" }}>
        {segments.map((seg) => (
          <div key={seg.label} style={{ padding: "8px 10px", borderRadius: "8px", background: "var(--adm-surface-subtle)", fontSize: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--adm-text-muted)" }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: seg.color }} />
              {seg.label}
            </div>
            <strong style={{ display: "block", marginTop: "3px", color: "var(--adm-text)" }}>
              {seg.displayValue || seg.value}
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}
