import { Card, CardHeader } from "./common/Card";
import { Tag } from "./common/Tag";

export default function NoticeBoard({ notices }) {
  return (
    <Card>
      <CardHeader title="공지사항" action="전체보기" />
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {notices.map(n => (
          <div key={n.id} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "9px 12px", borderRadius: 10, cursor: "pointer", background: "#f8fafc",
          }}>
            <Tag
              label={n.tag}
              color={n.urgent ? "#ef4444" : "#64748b"}
              bg={n.urgent ? "#fef2f2" : "#f1f5f9"}
            />
            <span style={{
              flex: 1, fontSize: 13, fontWeight: 500,
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
            }}>
              {n.title}
            </span>
            <span style={{ fontSize: 11, color: "#94a3b8", flexShrink: 0 }}>{n.date}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}