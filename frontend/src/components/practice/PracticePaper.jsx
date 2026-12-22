import { Eraser, Pencil } from "lucide-react";
import { useEffect, useRef } from "react";

const STROKE_COLOUR = "#2f6fed";
const STROKE_WIDTH = 7;

/**
 * A blank sheet of paper the child can write on with a finger, a pen or the
 * mouse. A faded guide letter or number sits underneath the drawing layer so
 * the child can trace it, exactly like a workbook page.
 */
export default function PracticePaper({ guide, caption }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);

  function prepareCanvas() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;

    if (rect.width === 0) return;

    canvas.width = Math.round(rect.width * ratio);
    canvas.height = Math.round(rect.height * ratio);

    const context = canvas.getContext("2d");
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = STROKE_WIDTH;
    context.strokeStyle = STROKE_COLOUR;
    context.fillStyle = STROKE_COLOUR;
  }

  useEffect(() => {
    prepareCanvas();

    if (typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(() => prepareCanvas());
    observer.observe(canvasRef.current);

    return () => observer.disconnect();
  }, []);

  function pointFrom(event) {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function handlePointerDown(event) {
    event.preventDefault();

    const canvas = canvasRef.current;
    canvas.setPointerCapture?.(event.pointerId);
    drawingRef.current = true;

    const point = pointFrom(event);
    lastPointRef.current = point;

    const context = canvas.getContext("2d");
    context.beginPath();
    context.arc(point.x, point.y, STROKE_WIDTH / 2, 0, Math.PI * 2);
    context.fill();
  }

  function handlePointerMove(event) {
    if (!drawingRef.current) return;

    const point = pointFrom(event);
    const previous = lastPointRef.current;
    const context = canvasRef.current.getContext("2d");

    context.beginPath();
    context.moveTo(previous.x, previous.y);
    context.lineTo(point.x, point.y);
    context.stroke();

    lastPointRef.current = point;
  }

  function handlePointerUp() {
    drawingRef.current = false;
    lastPointRef.current = null;
  }

  function clearPaper() {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.restore();
  }

  return (
    <section className="practice-board">
      <div className="practice-head">
        <div>
          <h2>My practice paper</h2>
          <p>{caption}</p>
        </div>
        <button type="button" className="clear-btn" onClick={clearPaper}>
          <Eraser size={15} aria-hidden="true" /> Clear paper
        </button>
      </div>

      <div className="paper-sheet">
        <span className="paper-line midline" aria-hidden="true" />
        <span className="paper-line baseline" aria-hidden="true" />
        <span className={`paper-guide ${guide.length > 6 ? "long" : ""}`} aria-hidden="true">
          {guide}
        </span>

        <canvas
          ref={canvasRef}
          className="paper-canvas"
          aria-label={`Practice paper. Trace ${guide} here.`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
      </div>

      <p className="paper-hint">
        <Pencil size={14} aria-hidden="true" />
        Use your finger, a pen or the mouse to write on the paper.
      </p>
    </section>
  );
}
