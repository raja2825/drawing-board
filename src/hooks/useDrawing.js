import { useRef, useState, useCallback } from "react";

const MAX_HISTORY = 10;

export default function useDrawing() {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const lastPos = useRef(null);
  const historyRef = useRef([]);
  const [, forceUpdate] = useState(0);

  const [color, setColor] = useState("#1a1a2e");
  const [brushSize, setBrushSize] = useState(4);
  const [tool, setTool] = useState("pen");

  const saveSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Save raw ImageData — no scaling issues at all
    const ctx = canvas.getContext("2d");
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current = [...historyRef.current, imageData].slice(-MAX_HISTORY);
    forceUpdate((n) => n + 1);
  }, []);

  const getPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * dpr,
      y: (clientY - rect.top) * dpr,
    };
  };

  const startDrawing = useCallback(
    (e) => {
      e.preventDefault();
      const canvas = canvasRef.current;
      if (!canvas) return;
      if (isDrawing.current) return; // guard against double triggers
      saveSnapshot();
      isDrawing.current = true;
      lastPos.current = getPos(e, canvas);
    },
    [saveSnapshot]
  );

  const draw = useCallback(
    (e) => {
      e.preventDefault();
      if (!isDrawing.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const pos = getPos(e, canvas);

      ctx.beginPath();
      ctx.moveTo(lastPos.current.x, lastPos.current.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
      ctx.lineWidth =
        (tool === "eraser" ? brushSize * 3 : brushSize) *
        (window.devicePixelRatio || 1);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      lastPos.current = pos;
    },
    [color, brushSize, tool]
  );

  const stopDrawing = useCallback(() => {
    isDrawing.current = false;
    lastPos.current = null;
  }, []);

  const undo = useCallback(() => {
    if (historyRef.current.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Remove the snapshot saved just before the last stroke
    const newHistory = historyRef.current.slice(0, -1);
    historyRef.current = newHistory;
    forceUpdate((n) => n + 1);

    if (newHistory.length === 0) {
      // Nothing left — clear to blank
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    // Restore the previous ImageData directly — no scaling
    const previous = newHistory[newHistory.length - 1];
    ctx.putImageData(previous, 0, 0);
  }, []);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    saveSnapshot();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [saveSnapshot]);

  return {
    canvasRef,
    color, setColor,
    brushSize, setBrushSize,
    tool, setTool,
    startDrawing, draw, stopDrawing,
    undo, clearCanvas,
    canUndo: historyRef.current.length > 0,
    undoStepsLeft: historyRef.current.length,
  };
}