import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

const BEAR_COLORS = ["#ffca3a", "#ff595e", "#8ac926", "#1982c4", "#9d4edd", "#ffffff"];
const MC_COLORS = ["#22c55e", "#22d3ee", "#facc15", "#ef4444", "#a855f7", "#ffffff"];
const BEN10_COLORS = ["#22c55e", "#39ff14", "#06b6d4", "#facc15", "#f8fafc", "#16a34a"];

export const ConfettiCanvas = forwardRef(function ConfettiCanvas({ theme = "bear" }, ref) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tick = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particlesRef.current = particlesRef.current.filter((p) => p.life > 0);
    for (const p of particlesRef.current) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.vx *= 0.985;
      p.rot += p.vRot;
      p.life -= 1;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.min(1, p.life / 24);
      ctx.fillStyle = p.color;
      if (themeRef.current === "minecraft") {
        // Crisp square pixel confetti
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.68);
      }
      ctx.restore();
    }

    if (particlesRef.current.length > 0) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      rafRef.current = null;
    }
  };

  const burst = (x, y, count = 65) => {
    const colors =
      themeRef.current === "minecraft"
        ? MC_COLORS
        : themeRef.current === "ben10"
        ? BEN10_COLORS
        : BEAR_COLORS;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9.5;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 6 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 85 + Math.random() * 55,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.25
      });
    }
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(tick);
    }
  };

  useImperativeHandle(ref, () => ({
    burst,
    fireworks() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      burst(w * 0.25, h * 0.28, 55);
      setTimeout(() => burst(w * 0.75, h * 0.25, 55), 180);
      setTimeout(() => burst(w * 0.5, h * 0.2, 85), 380);
    }
  }));

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />;
});
