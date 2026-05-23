export default function Toolbar({
  tool, setTool,
  brushSize, setBrushSize,
  onUndo, onClear,
  canUndo, undoStepsLeft,
}) {
  const btnStyle = (active) => ({
    padding: "8px 14px",
    borderRadius: 8,
    border: "1.5px solid",
    borderColor: active ? "#6d6875" : "#ddd",
    background: active ? "#6d6875" : "transparent",
    color: active ? "#fff" : "#444",
    cursor: "pointer",
    fontWeight: 500,
    fontSize: 13,
    transition: "all 0.15s",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.05em" }}>
          TOOL
        </label>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btnStyle(tool === "pen")} onClick={() => setTool("pen")}> Pen</button>
          <button style={btnStyle(tool === "eraser")} onClick={() => setTool("eraser")}> Eraser</button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.05em" }}>
          BRUSH SIZE — {brushSize}px
        </label>
        <input
          type="range"
          min={1}
          max={40}
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 11, color: "#888", fontWeight: 500, letterSpacing: "0.05em" }}>
          ACTIONS
        </label>
        <button
          onClick={onUndo}
          disabled={!canUndo}
          style={{
            ...btnStyle(false),
            opacity: canUndo ? 1 : 0.4,
            cursor: canUndo ? "pointer" : "not-allowed",
          }}
        >
          ↩ Undo ({undoStepsLeft}/10)
        </button>
        <button onClick={onClear} style={{ ...btnStyle(false), borderColor: "#e63946", color: "#e63946" }}>
           Clear All
        </button>
      </div>
    </div>
  );
}