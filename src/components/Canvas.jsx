import { useEffect } from "react";

export default function Canvas({ canvasRef, onMouseDown, onMouseMove, onMouseUp, tool }) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    // Set actual pixel size based on DPR
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    // DO NOT scale the context — getPos handles DPR manually
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, [canvasRef]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        cursor: tool === "eraser" ? "cell" : "crosshair",
        borderRadius: "12px",
      }}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchStart={onMouseDown}
      onTouchMove={onMouseMove}
      onTouchEnd={onMouseUp}
    />
  );
}