import { useState } from "react";
import { Card, CardHeader } from "./common/Card";
import { Avatar } from "./common/Avatar";
import { Tag } from "./common/Tag";

// ── StatCards.jsx ─────────────────────────────────
export function StatCards({ stats }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
      {stats.map((s, i) => (
        <Card key={i} style={{ padding: "18px 22px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "#64748b", marginTop: 5 }}>{s.label}</div>
          </div>
          <div style={{ width: 4, height: 28, borderRadius: 4, background: s.color, opacity: 0.25 }} />
        </Card>
      ))}
    </div>
  );
}
