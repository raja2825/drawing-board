export default function UndoBar({ undoStepsLeft }) {
  const max = 10;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 12, color: "#888" }}>Undo history</span>
      <div style={{ display: "flex", gap: 3 }}>
        {Array.from({ length: max }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: 3,
              background: i < undoStepsLeft ? "#6d6875" : "#e0e0e0",
              transition: "background 0.2s",
            }}
          />
        ))}
      </div>
      <span style={{ fontSize: 12, color: "#888" }}>{undoStepsLeft}/10</span>
    </div>
  );
}