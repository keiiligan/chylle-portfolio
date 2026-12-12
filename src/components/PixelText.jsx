import { useEffect, useRef } from "react";
import useTheme from "../hooks/useTheme.js";

const FONT = '"Instrument Serif"';

export default function PixelText({ text, rows = 28, className = "w-full" }) {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    const fontSize = Math.round(rows * 1.35);
    const font = `italic ${fontSize}px ${FONT}`;

    async function draw() {
      await document.fonts.load(font);
      if (cancelled) return;

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.font = font;
      const box = ctx.measureText(text);
      const pad = 2;
      const width =
        Math.ceil(box.actualBoundingBoxLeft + box.actualBoundingBoxRight) +
        pad * 2;
      const height =
        Math.ceil(box.actualBoundingBoxAscent + box.actualBoundingBoxDescent) +
        pad * 2;

      canvas.width = width;
      canvas.height = height;
      ctx.font = font;
      ctx.fillStyle = getComputedStyle(canvas).color; // the current text color
      ctx.fillText(
        text,
        pad + box.actualBoundingBoxLeft,
        pad + box.actualBoundingBoxAscent,
      );

      const image = ctx.getImageData(0, 0, width, height);
      for (let i = 3; i < image.data.length; i += 4) {
        image.data[i] = image.data[i] > 110 ? 255 : 0;
      }
      ctx.putImageData(image, 0, 0);
    }

    draw();
    return () => {
      cancelled = true;
    };
  }, [text, rows, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-auto text-ink [image-rendering:pixelated] ${className}`}
    />
  );
}
