export function Card({ children, style }) {
  return (
    <section
      style={{
        background: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: 16,
        padding: 16,
        boxShadow: "0 1px 2px rgba(15,23,42,0.06)",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

export function CardHeader({ title, action, onAction }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
      }}
    >
      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "-0.2px" }}>{title}</div>
      {action ? (
        <button
          type="button"
          onClick={onAction}
          style={{
            border: "none",
            background: "transparent",
            color: "#64748b",
            fontSize: 11,
            fontWeight: 700,
            cursor: onAction ? "pointer" : "default",
            padding: 0,
          }}
        >
          {action}
        </button>
      ) : null}
    </div>
  );
}