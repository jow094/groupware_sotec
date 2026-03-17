 import { Card, CardHeader } from "./common/Card";
import { Avatar } from "./common/Avatar";
 
 // ── Messages.jsx ──────────────────────────────────
 export function Messages({ messages }) {
    return (
      <Card>
        <CardHeader title="받은 쪽지" action="전체보기" />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {messages.map(m => (
            <div key={m.id} style={{
              display: "flex", alignItems: "center", gap: 11,
              padding: "9px 12px", borderRadius: 10, background: "#f8fafc", cursor: "pointer",
            }}>
              <Avatar name={m.from} color={m.color} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{m.from}</div>
                <div style={{
                  fontSize: 12, color: "#64748b",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {m.text}
                </div>
              </div>
              <span style={{ fontSize: 11, color: "#94a3b8", flexShrink: 0 }}>{m.time}</span>
            </div>
          ))}
        </div>
      </Card>
    );
  }