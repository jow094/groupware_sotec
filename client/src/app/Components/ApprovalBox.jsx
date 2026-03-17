import { useState } from "react";
import { Card, CardHeader } from "./common/Card";
import { Avatar } from "./common/Avatar";
import { Tag } from "./common/Tag";

const statusStyle = {
  "대기": { color: "#f59e0b", bg: "#fffbeb" },
  "승인": { color: "#10b981", bg: "#ecfdf5" },
  "반려": { color: "#ef4444", bg: "#fef2f2" },
};

export default function ApprovalBox({ initialData }) {
  const [approvals, setApprovals] = useState(initialData);

  const approve = (id) => setApprovals(a => a.map(x => x.id === id ? { ...x, status: "승인" } : x));
  const reject  = (id) => setApprovals(a => a.map(x => x.id === id ? { ...x, status: "반려" } : x));

  return (
    <Card>
      <CardHeader title="결재함" action="전체보기" />
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {approvals.map(a => (
          <div key={a.id} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "9px 12px", borderRadius: 10, background: "#f8fafc",
          }}>
            <Avatar name={a.from} color={a.fromColor} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 13, fontWeight: 500,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>
                {a.title}
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>
                {a.from} · {a.date}
              </div>
            </div>
            {a.status === "대기" ? (
              <div style={{ display: "flex", gap: 5 }}>
                <button onClick={() => approve(a.id)} style={{
                  fontSize: 11, padding: "3px 10px", borderRadius: 7, border: "none",
                  background: "#ecfdf5", color: "#10b981", cursor: "pointer", fontWeight: 600,
                }}>승인</button>
                <button onClick={() => reject(a.id)} style={{
                  fontSize: 11, padding: "3px 10px", borderRadius: 7, border: "none",
                  background: "#fef2f2", color: "#ef4444", cursor: "pointer", fontWeight: 600,
                }}>반려</button>
              </div>
            ) : (
              <Tag
                label={a.status}
                color={statusStyle[a.status].color}
                bg={statusStyle[a.status].bg}
              />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}