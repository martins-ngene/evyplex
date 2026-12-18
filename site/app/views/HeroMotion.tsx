"use client";

import { useEffect, useRef } from "react";
import "./motion.css";

type Wave = { x: number; y: number; start: number; amplitude: number };

export default function HeroMotion() {
  const surface = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = surface.current!;
    const hero = canvas.closest<HTMLElement>("#hero")!;
    const layer = canvas.parentElement!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      last = 0,
      time = 0;
    const pointer = { x: 0, y: 0, active: false };
    const waves: Wave[] = [];
    const rows = 38;
    const columns = 106;
    let width = 0,
      height = 0;
    let ink: CanvasGradient;
    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;
      const ratio = Math.min(2, devicePixelRatio, 2600 / width);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
      ink = ctx!.createLinearGradient(0, 0, width, 0);
      ink.addColorStop(0, "#409eff");
      ink.addColorStop(0.28, "#8865fa");
      ink.addColorStop(0.58, "#32baff");
      ink.addColorStop(0.85, "#847aff");
      ink.addColorStop(1, "#418aff");
      draw();
    }
    function draw() {
      if (!width || !height || !ctx) return;
      ctx.clearRect(0, 0, width, height);
      const unit = Math.min(1.6, Math.max(0.72, width / 1248));
      const count = Math.min(columns, Math.floor(width / 7));
      const gap = width / count;
      ctx.fillStyle = ink;
      // Project the rows farther apart in the foreground.
      for (let row = 0; row < rows; row++) {
        const depth = row / (rows - 1);
        const baseline = height * (0.1 + 0.31 * depth + 0.65 * depth * depth);
        const phase = depth * 6 - time * 0.86;
        const radius = unit * (0.78 + depth * 1.42);
        ctx.globalAlpha = (0.15 + 0.48 * depth) * Math.min(1, (row + 1) / 5);
        ctx.beginPath();
        for (let col = -4; col <= count + 4; col++) {
          const u = col / count;
          const x = col * gap + Math.sin(phase + u * 7) * gap * 0.82;
          let y =
            baseline +
            height *
              (0.027 * Math.sin(u * 12 + phase) +
                0.018 * Math.cos(19 * u - 4 * depth + time * 0.62) +
                0.029 * Math.sin(u * 6 + time * 0.54 + depth * 3));
          let lift = 0;
          if (pointer.active) {
            const dx = x - pointer.x,
              dy = y - pointer.y;
            lift =
              22 *
              unit *
              Math.exp(-(dx * dx + dy * dy) / (15000 * unit * unit));
          }
          // Each gesture emits a traveling crest and a smaller trailing trough.
          for (const wave of waves) {
            const age = time - wave.start;
            const dx = x - wave.x,
              dy = y - wave.y;
            const distance = Math.sqrt(dx * dx + dy * dy) / unit;
            const delta = distance - age * 245;
            if (Math.abs(delta) < 108)
              lift +=
                wave.amplitude *
                unit *
                Math.cos(delta * 0.049) *
                Math.exp((-delta * delta) / 2400 - age * 1.6);
          }
          y -= lift;
          const r = radius * (1 + Math.min(0.8, Math.abs(lift) * 0.022));
          ctx.moveTo(x + r, y);
          ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    }
    function animate(now: number) {
      frame = requestAnimationFrame(animate);
      if (now - last < 1000 / 40) return;
      time += Math.min(0.06, (now - last) / 1000);
      last = now;
      while (waves.length && time - waves[0].start > 2.2) waves.shift();
      draw();
    }
    function reset() {
      pointer.active = false;
      layer.style.removeProperty("--follow-x");
      layer.style.removeProperty("--follow-y");
    }
    function sync() {
      cancelAnimationFrame(frame);
      const running = visible && !document.hidden && !motion.matches;
      layer.toggleAttribute("data-running", running);
      if (running) {
        last = performance.now();
        frame = requestAnimationFrame(animate);
      } else {
        reset();
        waves.length = 0;
        draw();
      }
    }
    function move(e: PointerEvent) {
      if (motion.matches) return;
      const bounds = hero.getBoundingClientRect();
      const x = (e.clientX - bounds.left) / bounds.width;
      const y = (e.clientY - bounds.top) / bounds.height;
      layer.style.setProperty("--follow-x", (x - 0.5) * 128 + "px");
      layer.style.setProperty("--follow-y", (y - 0.34) * 108 + "px");
      const field = canvas.getBoundingClientRect();
      pointer.x = e.clientX - field.left;
      pointer.y = e.clientY - field.top;
      pointer.active = pointer.y >= 0;
      const tap = e.type === "pointerdown";
      const previous = waves.at(-1);
      if (
        pointer.active &&
        (tap || !previous || time - previous.start > 0.15)
      ) {
        waves.push({
          x: pointer.x,
          y: pointer.y,
          start: time,
          amplitude: tap ? 46 : 21,
        });
        if (waves.length > 5) waves.shift();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(resize);
    resize();
    size.observe(canvas);
    observer.observe(hero);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerdown", move, { passive: true });
    hero.addEventListener("pointerleave", reset);
    hero.addEventListener("pointercancel", reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerdown", move);
      hero.removeEventListener("pointerleave", reset);
      hero.removeEventListener("pointercancel", reset);
    };
  }, []);
  return (
    <div className="hero-motion" aria-hidden="true">
      <div className="orb violet" />
      <div className="orb azure" />
      <div className="orb glow" />
      <canvas ref={surface} />
    </div>
  );
}
