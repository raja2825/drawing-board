const PALETTE = [
  "#1a1a2e", "#e63946", "#f4a261", "#2a9d8f",
  "#457b9d", "#a8dadc", "#6d6875", "#f1faee",
  "#000000", "#ffffff",
];

export default function ColorPicker({ color, setColor }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.05em" }}>
        COLOR
      </label>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {PALETTE.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: c,
              border: color === c ? "3px solid #6d6875" : "2px solid #e0e0e0",
              cursor: "pointer",
              transition: "transform 0.1s",
              transform: color === c ? "scale(1.2)" : "scale(1)",
            }}
          />
        ))}
      </div>
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        style={{ width: "100%", height: 32, border: "none", cursor: "pointer", borderRadius: 6 }}
      />
    </div>
  );
}