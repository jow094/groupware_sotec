 import { Card, CardHeader } from "./common/Card";

 
 // ── Schedule.jsx ──────────────────────────────────
 export function Schedule({ schedule }) {
    return (
      <Card>
        <CardHeader title="오늘의 일정" action="일정 추가" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {schedule.map(s => (
            <div key={s.id} style={{ display: "flex", gap: 12, alignItems: "stretch" }}>
              <div style={{ width: 3, borderRadius: 4, background: s.color, flexShrink: 0, minHeight: 44 }} />
              <div style={{
                flex: 1, background: "#f8fafc", borderRadius: 10, padding: "10px 14px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{s.time} · {s.duration}</div>
                </div>
                <div style={{
                  fontSize: 11, fontWeight: 600, color: s.color,
                  background: s.color + "18", padding: "3px 9px", borderRadius: 6,
                }}>
                  {s.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  }
  
 