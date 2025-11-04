import { useEffect, useRef, useState } from "react";

type Action = "FOLD" | "CALL" | "RAISE" | "MIX";

interface Cell {
  action: Action;
  mix?: { raise: number; call: number }; // For MIX type
}

const GRID_SIZE = 13;
const CELL_SIZE = 40;
const COLORS = {
  FOLD: "#e74c3c",
  CALL: "#f1c40f",
  RAISE: "#2ecc71",
};

function blendColors(colorA: string, colorB: string, ratio: number): string {
  const hexToRgb = (hex: string) => {
    const n = parseInt(hex.replace("#", ""), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const rgbToHex = (r: number, g: number, b: number) =>
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = Math.round(x).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("");

  const [r1, g1, b1] = hexToRgb(colorA);
  const [r2, g2, b2] = hexToRgb(colorB);
  const r = r1 * ratio + r2 * (1 - ratio);
  const g = g1 * ratio + g2 * (1 - ratio);
  const b = b1 * ratio + b2 * (1 - ratio);
  return rgbToHex(r, g, b);
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoverInfo, setHoverInfo] = useState<string | null>(null);
  const [cells, setCells] = useState<Cell[][]>([]);

  useEffect(() => {
    // Generate random actions for each cell
    const newCells: Cell[][] = Array.from({ length: GRID_SIZE }, () =>
      Array.from({ length: GRID_SIZE }, () => {
        const random = Math.random();
        if (random < 0.25) return { action: "FOLD" };
        if (random < 0.5) return { action: "CALL" };
        if (random < 0.75) return { action: "RAISE" };
        return {
          action: "MIX",
          mix: {
            raise: Math.floor(Math.random() * 60 + 20),
            call: Math.floor(Math.random() * 60 + 20),
          },
        };
      })
    );
    setCells(newCells);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || cells.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = GRID_SIZE * CELL_SIZE;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, size, size);
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const cell = cells[y][x];
        let color = COLORS[cell.action];
        if (cell.action === "MIX" && cell.mix) {
          color = blendColors(COLORS.RAISE, COLORS.CALL, cell.mix.raise / 100);
        }

        const posX = x * CELL_SIZE;
        const posY = y * CELL_SIZE;
        ctx.fillStyle = color;
        ctx.fillRect(posX, posY, CELL_SIZE, CELL_SIZE);
        ctx.strokeStyle = "#333";
        ctx.strokeRect(posX, posY, CELL_SIZE, CELL_SIZE);

        ctx.fillStyle = "#000";
        ctx.fillText(cell.action, posX + CELL_SIZE / 2, posY + CELL_SIZE / 2);
      }
    }
  }, [cells]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / CELL_SIZE);
    const y = Math.floor((e.clientY - rect.top) / CELL_SIZE);
    const cell = cells[y]?.[x];
    if (cell) {
      if (cell.action === "MIX" && cell.mix) {
        setHoverInfo(`Raise ${cell.mix.raise}%, Call ${cell.mix.call}%`);
      } else {
        setHoverInfo(cell.action);
      }
    } else {
      setHoverInfo(null);
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "2rem",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2>RangeMaster Canvas Demo</h2>
      <canvas
        ref={canvasRef}
        width={GRID_SIZE * CELL_SIZE}
        height={GRID_SIZE * CELL_SIZE}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverInfo(null)}
        style={{ border: "1px solid #aaa", cursor: "pointer" }}
      />
      {hoverInfo && (
        <div
          style={{
            marginTop: "1rem",
            background: "#f4f4f4",
            display: "inline-block",
            padding: "8px 16px",
            borderRadius: "8px",
          }}
        >
          {hoverInfo}
        </div>
      )}
    </div>
  );
}
