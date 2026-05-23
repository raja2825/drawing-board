import useDrawing from "./hooks/useDrawing";
import Canvas from "./components/Canvas";
import Toolbar from "./components/Toolbar";
import ColorPicker from "./components/ColorPicker";
import UndoBar from "./components/UndoBar";

export default function App() {
  const {
    canvasRef,
    color, setColor,
    brushSize, setBrushSize,
    tool, setTool,
    startDrawing, draw, stopDrawing,
    undo, clearCanvas,
    canUndo, undoStepsLeft,
  } = useDrawing();

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      fontFamily: "'Segoe UI', sans-serif",
      background: "#f7f5f2",
    }}>
      {/* Sidebar */}
      <div style={{
        width: 220,
        background: "#fff",
        borderRight: "1px solid #ece8e4",
        padding: 24,
        display: "flex",
        flexDirection: "column",
        gap: 24,
        overflowY: "auto",
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#1a1a2e" }}>🎨 DrawPad</h1>
          <p style={{ margin: "4px 0 0", fontSize: 12, color: "#aaa" }}>10-step undo canvas</p>
        </div>

        <ColorPicker color={color} setColor={setColor} />

        <Toolbar
          tool={tool} setTool={setTool}
          brushSize={brushSize} setBrushSize={setBrushSize}
          onUndo={undo} onClear={clearCanvas}
          canUndo={canUndo} undoStepsLeft={undoStepsLeft}
        />
      </div>

      {/* Canvas area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: 24, gap: 12 }}>
        <UndoBar undoStepsLeft={undoStepsLeft} />
        <div style={{ flex: 1, borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
          <Canvas
            canvasRef={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            tool={tool}
          />
        </div>
      </div>
    </div>
  );
}