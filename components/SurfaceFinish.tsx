"use client";

import { useEffect, useRef } from "react";

/**
 * Acabamento de superfície do conceito: marca d'água gerada em runtime sobre
 * canvas (camada que não existe como arquivo) + selo fixo de identificação.
 * Camadas de autoria documentadas no README ("Autoria e remoção").
 */

const GLYPH = "Lucas Bohrer · Esboço conceito";
const TINT = "80, 65, 27"; // bronze áureo #50411B

function paintFinish(canvas: HTMLCanvasElement) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.font = "600 22px 'IBM Plex Mono', monospace";
  ctx.textBaseline = "middle";

  const stepX = 620;
  const stepY = 400;
  let seed = 23;
  const jitter = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647 - 0.5;
  };

  for (let row = -1; row * stepY < height + stepY; row += 1) {
    for (let col = -1; col * stepX < width + stepX; col += 1) {
      const x = col * stepX + (row % 2 === 0 ? 0 : stepX / 2);
      const y = row * stepY;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((-24 + jitter() * 3.2) * (Math.PI / 180));
      ctx.transform(1, jitter() * 0.045, jitter() * 0.03, 1 + jitter() * 0.05, 0, 0);
      ctx.fillStyle = `rgba(${TINT}, ${0.05 + Math.abs(jitter()) * 0.025})`;
      ctx.fillText(GLYPH, jitter() * 14, jitter() * 10);
      ctx.restore();
    }
  }
}

export default function SurfaceFinish() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    paintFinish(canvas);
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => paintFinish(canvas), 160);
    };
    window.addEventListener("resize", onResize);

    console.log(
      "%c✦ Espaço A&A Eventos — site conceito%c\nAutoria: Lucas Bohrer · Esboço de prospecção, uso comercial somente mediante contrato.",
      "font-size:15px;font-weight:700;color:#50411B",
      "font-size:12px;color:#9C2326",
    );

    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[70]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-4 left-4 z-[80] flex items-center gap-2 border border-ouro/60 bg-tinta/92 px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-papel shadow-[0_10px_30px_rgba(0,0,0,.45)] backdrop-blur sm:text-[10px]"
      >
        <span className="text-ouro">✦</span>
        Esboço conceito · Lucas Bohrer
      </div>
    </>
  );
}
