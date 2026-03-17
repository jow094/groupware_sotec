export default function Header({ name = "승쨩", scheduleCount = 3, notifCount = 5 }) {
    const today = new Date().toLocaleDateString("ko-KR", {
      year: "numeric", month: "long", day: "numeric", weekday: "long",
    });
  
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px" }}>
            안녕하세요, {name}님
          </div>
          <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>
            {today} · 오늘 일정 {scheduleCount}건이 있습니다
          </div>
        </div>
  
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {/* Search */}
          <div style={{
            height: 36, background: "#fff", border: "1px solid #e2e8f0",
            borderRadius: 10, padding: "0 14px", display: "flex", alignItems: "center",
            gap: 8, fontSize: 12, color: "#94a3b8", cursor: "text",
          }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
            </svg>
            검색
          </div>
  
          {/* Bell */}
          <div style={{ position: "relative" }}>
            <button style={{
              width: 36, height: 36, background: "#fff", border: "1px solid #e2e8f0",
              borderRadius: 10, cursor: "pointer", display: "flex",
              alignItems: "center", justifyContent: "center", color: "#64748b",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 01-3.46 0"/>
              </svg>
            </button>
            {notifCount > 0 && (
              <div style={{
                position: "absolute", top: -3, right: -3, width: 14, height: 14,
                background: "#ef4444", borderRadius: "50%", fontSize: 8, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800,
              }}>
                {notifCount}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
  