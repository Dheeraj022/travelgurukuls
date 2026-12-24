"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  alpha: number;
}

interface Puff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

const COL_WIDTH = 6;
const MAX_PILE = 54;
const FLAKE_COUNT = 55;
const BRUSH_RADIUS = 68;

export function SnowfallOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let bottomOffset = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const measureBottomOffset = () => {
      const bar = document.getElementById("mobile-sticky-bar");
      if (!bar) return 0;
      const rect = bar.getBoundingClientRect();
      return rect.height > 0 ? rect.height : 0;
    };

    const getFloorY = () => height - bottomOffset;

    let cols = Math.ceil(width / COL_WIDTH) + 1;
    let pile = new Float32Array(cols);
    const puffs: Puff[] = [];
    const flakes: Flake[] = [];

    const seedInitialDrift = () => {
      const isMobile = width < 768;
      for (let i = 0; i < cols; i++) {
        const wave = isMobile
          ? Math.sin(i * 0.12) * 2.5 + Math.cos(i * 0.05) * 1.5 + 4
          : Math.sin(i * 0.08) * 3 + Math.cos(i * 0.035) * 2 + 5;
        pile[i] = Math.max(0, wave);
      }
    };

    const resize = () => {
      const oldPile = pile;
      const oldCols = cols;
      width = window.innerWidth;
      height = window.innerHeight;
      bottomOffset = measureBottomOffset();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / COL_WIDTH) + 1;
      pile = new Float32Array(cols);
      if (oldCols > 0) {
        for (let i = 0; i < cols; i++) {
          const mapped = Math.min(
            oldCols - 1,
            Math.floor((i / cols) * oldCols)
          );
          pile[i] = oldPile[mapped] || 0;
        }
      }
    };

    resize();
    seedInitialDrift();

    const maxPileForViewport = () => (width < 768 ? 34 : MAX_PILE);

    for (let i = 0; i < FLAKE_COUNT; i++) {
      const floorY = getFloorY();
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * floorY,
        r: 1.4 + Math.random() * 2.8,
        vy: 0.45 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + Math.random() * 0.45,
      });
    }

    let lastMouseX: number | null = null;

    const sweepAt = (clientX: number, clientY: number) => {
      const floorY = getFloorY();
      const dx = lastMouseX === null ? 0 : clientX - lastMouseX;
      lastMouseX = clientX;

      const startCol = Math.max(0, Math.floor((clientX - BRUSH_RADIUS) / COL_WIDTH));
      const endCol = Math.min(cols - 1, Math.ceil((clientX + BRUSH_RADIUS) / COL_WIDTH));

      for (let c = startCol; c <= endCol; c++) {
        const cx = c * COL_WIDTH;
        const distX = cx - clientX;
        if (Math.abs(distX) > BRUSH_RADIUS) continue;

        const pileTopY = floorY - pile[c];
        // Allow sweeping when pointer moves close to or inside the snowbank
        if (clientY >= pileTopY - BRUSH_RADIUS * 0.9 && clientY <= floorY + 24) {
          const falloff = 1 - Math.abs(distX) / BRUSH_RADIUS;
          const removeAmount = Math.min(pile[c], (4.5 + Math.abs(dx) * 0.16) * falloff);
          if (removeAmount > 0.25) {
            pile[c] = Math.max(0, pile[c] - removeAmount);

            // Spawn subtle fluttering snow puffs as you brush
            if (Math.random() < 0.32 && puffs.length < 90) {
              puffs.push({
                x: cx,
                y: pileTopY,
                vx: dx * 0.18 + (Math.random() - 0.5) * 2.2,
                vy: -1.4 - Math.random() * 2.2,
                r: 1.5 + Math.random() * 2.6,
                life: 0,
                maxLife: 28 + Math.random() * 24,
              });
            }
          }
        }
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      sweepAt(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      lastMouseX = null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) sweepAt(touch.clientX, touch.clientY);
    };

    const handleTouchEnd = () => {
      lastMouseX = null;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    let rafId = 0;
    let time = 0;

    const tick = () => {
      time += 0.016;
      // Keep floor synced in case mobile browser chrome or safe-area bar changes height
      bottomOffset = measureBottomOffset();
      const floorY = getFloorY();
      const maxPile = maxPileForViewport();

      ctx.clearRect(0, 0, width, height);

      // 1. Update & draw falling flakes (stopping cleanly on top of the fixed bottom bar on mobile)
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(time * 1.1 + f.phase) * 0.32;

        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;

        const col = Math.max(0, Math.min(cols - 1, Math.round(f.x / COL_WIDTH)));
        const surfaceY = floorY - pile[col];

        if (f.y >= surfaceY) {
          // Deposit snow smoothly onto the column and its neighbours
          const deposit = f.r * 0.28;
          pile[col] = Math.min(maxPile, pile[col] + deposit);
          if (col > 0) pile[col - 1] = Math.min(maxPile, pile[col - 1] + deposit * 0.5);
          if (col < cols - 1) pile[col + 1] = Math.min(maxPile, pile[col + 1] + deposit * 0.5);

          // Recycle flake back to top
          f.y = -8 - Math.random() * 20;
          f.x = Math.random() * width;
        }

        if (f.y <= floorY + 2) {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
          ctx.shadowColor = "rgba(219, 234, 254, 0.85)";
          ctx.shadowBlur = 4;
          ctx.fill();
        }
      }

      ctx.shadowBlur = 0;

      // 2. Gently smooth steep snowbank edges so drifts look organic
      for (let i = 1; i < cols - 1; i++) {
        const diffLeft = pile[i] - pile[i - 1];
        const diffRight = pile[i] - pile[i + 1];
        if (diffLeft > 4) {
          const shift = (diffLeft - 4) * 0.14;
          pile[i] -= shift;
          pile[i - 1] += shift;
        }
        if (diffRight > 4) {
          const shift = (diffRight - 4) * 0.14;
          pile[i] -= shift;
          pile[i + 1] += shift;
        }
      }

      // 3. Draw accumulated bottom snowbank sitting directly on floorY (top of mobile sticky bar)
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      for (let i = 0; i < cols; i++) {
        const x = i * COL_WIDTH;
        const y = floorY - pile[i] * 1.1;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, floorY);
      ctx.closePath();
      ctx.fillStyle = "rgba(219, 234, 254, 0.72)";
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, floorY);
      for (let i = 0; i < cols; i++) {
        const x = i * COL_WIDTH;
        const y = floorY - pile[i];
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, floorY);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, floorY - maxPile, 0, floorY);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
      grad.addColorStop(1, "rgba(241, 245, 249, 0.98)");
      ctx.fillStyle = grad;
      ctx.fill();

      // 4. Draw scattered brush puffs
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          puffs.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08; // light gravity
        p.vx *= 0.96;

        const progress = p.life / p.maxLife;
        const alpha = (1 - progress) * 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 - progress * 0.35), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none"
    />
  );
}
