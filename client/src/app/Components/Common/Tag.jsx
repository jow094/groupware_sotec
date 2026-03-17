export function Tag({ label, color, bg }) {
    return (
      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          padding: "2px 8px",
          borderRadius: 6,
          background: bg,
          color,
          letterSpacing: "0.3px",
          flexShrink: 0,
        }}
      >
        {label}
      </span>
    );
  }

export default Tag;