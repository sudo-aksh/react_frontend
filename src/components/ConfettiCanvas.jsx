import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

const BURST_COLORS = ["#fde047", "#ff477e", "#38bdf8", "#a855f7", "#4ade80", "#ffffff"];
const SAKURA_COLORS = ["#fbcfe8", "#f9a8d4", "#f472b6"];

function drawAnimeStar(ctx, size) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const ox = Math.cos(angle) * size;
    const oy = Math.sin(angle) * size;
    const ix = Math.cos(angle + Math.PI / 4) * (size * 0.34);
    const iy = Math.sin(angle + Math.PI / 4) * (size * 0.34);
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
}

export const ConfettiCanvas = forwardRef(function ConfettiCanvas(_, ref) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const petalsRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    // Initialize gentle ambient anime sakura petals
    const count = window.innerWidth < 600 ? 12 : 20;
    petalsRef.current = Array.from({ length: count }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: -0.45 - Math.random() * 0.55,
      vy: 0.7 + Math.random() * 0.85,
      size: 6 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.04,
      sway: Math.random() * Math.PI * 2,
      color: SAKURA_COLORS[Math.floor(Math.random() * SAKURA_COLORS.length)]
    }));

    const tick = () => {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw ambient sakura petals
      for (const s of petalsRef.current) {
        s.sway += 0.03;
        s.x += s.vx + Math.sin(s.sway) * 0.55;
        s.y += s.vy;
        s.rot += s.vRot;

        if (s.y > canvas.height + 16) {
          s.y = -16;
          s.x = Math.random() * (canvas.width + 60);
        }
        if (s.x < -20) s.x = canvas.width + 16;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.globalAlpha = 0.68;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, s.size, s.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw burst particles (anime stars + ribbons)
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
        if (p.star) {
          drawAnimeStar(ctx, p.size * 0.9);
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.68);
        }
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const burst = (x, y, count = 65) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.2 + Math.random() * 9.5;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.4,
        size: 6 + Math.random() * 6,
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
        star: i % 3 === 0,
        life: 85 + Math.random() * 55,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.25
      });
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
