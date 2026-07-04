"use client";

import { useEffect, useRef } from "react";

export function HeroMotif() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const ctx: CanvasRenderingContext2D = context;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 380;
    const h = 150;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId: number;

    function draw(time: number) {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.28;
      const cy = h * 0.62;

      for (let i = 0; i < 4; i++) {
        const r = 18 + i * 22;
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI * 1.1, Math.PI * 1.85);
        ctx.strokeStyle = "#cabf9d";
        ctx.globalAlpha = 0.5 - i * 0.09;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      const angle = reduceMotion ? Math.PI * 1.5 : Math.PI * 1.5 + Math.sin(time / 1800) * 0.5;
      const r2 = 62;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#b28c42";
      ctx.fill();

      const gx = w * 0.62;
      const gy = h * 0.22;
      const gs = 16;
      ctx.fillStyle = "#2d6a4f";
      ctx.globalAlpha = 0.45;
      for (let col = 0; col < 6; col++) {
        for (let row = 0; row < 4; row++) {
          ctx.beginPath();
          ctx.arc(gx + col * gs, gy + row * gs, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (!reduceMotion) frameId = requestAnimationFrame(draw);
    }

    frameId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return <canvas ref={ref} className="block h-[150px] w-full" />;
}
