import { useEffect, useRef, useState } from "react";
import { BEN10_SKINS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

const W = 840;
const H = 380;
const GROUND_Y = 318;
const GRAVITY = 0.62;
const JUMP_FORCE = -11.6;

function getZone(score) {
  if (score < 120) {
    return {
      name: "Bellwood Rooftops",
      skyTop: "#091526",
      skyBot: "#134e4a",
      groundTop: "#22c55e",
      groundBody: "#1e293b",
      grid: "rgba(57, 255, 20, 0.12)"
    };
  }
  if (score < 260) {
    return {
      name: "Null Void Sector",
      skyTop: "#1e1b4b",
      skyBot: "#4c1d95",
      groundTop: "#06b6d4",
      groundBody: "#0f172a",
      grid: "rgba(34, 211, 238, 0.14)"
    };
  }
  return {
    name: "Vilgax Flagship",
    skyTop: "#1f0808",
    skyBot: "#7f1d1d",
    groundTop: "#39ff14",
    groundBody: "#18181b",
    grid: "rgba(239, 68, 68, 0.16)"
  };
}

export function Ben10AlienGame({
  equippedHat = "proto",
  equippedSkin = "ben",
  onAwardCoins,
  onCelebrate,
  showToast
}) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [blasted, setBlasted] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem("ben10_virat_best") || 0);
    } catch {
      return 0;
    }
  });
  const [statusText, setStatusText] = useState("It's Hero Time!");
  const [surgePct, setSurgePct] = useState(100);
  const [pressedCtrl, setPressedCtrl] = useState({ jump: false, blast: false, surge: false });

  const appearanceRef = useRef({ hat: equippedHat, skin: equippedSkin });
  useEffect(() => {
    appearanceRef.current = { hat: equippedHat, skin: equippedSkin };
  }, [equippedHat, equippedSkin]);

  const callbacksRef = useRef({ onAwardCoins, onCelebrate, showToast });
  useEffect(() => {
    callbacksRef.current = { onAwardCoins, onCelebrate, showToast };
  }, [onAwardCoins, onCelebrate, showToast]);

  const gameRef = useRef({
    state: "idle", // idle | playing | lost
    score: 0,
    blasted: 0,
    hp: 3,
    invuln: 0,
    surgeTimer: 0,
    surgeCharge: 100,
    blastCooldown: 0,
    shake: 0,
    tick: 0,
    speed: 5.8,
    spawnTimer: 48,
    cellTimer: 28,
    player: { x: 105, y: GROUND_Y - 54, w: 36, h: 54, vy: 0, onGround: true, jumpsLeft: 2 },
    bolts: [],
    enemies: [],
    pickups: [],
    particles: [],
    popups: []
  });

  const startGame = () => {
    const g = gameRef.current;
    g.state = "playing";
    g.score = 0;
    g.blasted = 0;
    g.hp = 3;
    g.invuln = 0;
    g.surgeTimer = 0;
    g.surgeCharge = 100;
    g.blastCooldown = 0;
    g.shake = 0;
    g.speed = 5.8;
    g.spawnTimer = 42;
    g.cellTimer = 24;
    g.player = { x: 105, y: GROUND_Y - 54, w: 36, h: 54, vy: 0, onGround: true, jumpsLeft: 2 };
    g.bolts = [];
    g.enemies = [];
    g.pickups = [];
    g.particles = [];
    g.popups = [];
    setScore(0);
    setBlasted(0);
    setSurgePct(100);
    setStatusText("Hero Mode! ❤️❤️❤️");
  };

  const triggerJump = () => {
    soundFx.unlock();
    const g = gameRef.current;
    if (g.state !== "playing") {
      soundFx.omniTransform();
      startGame();
      return;
    }
    if (g.player.jumpsLeft > 0) {
      g.player.vy = g.player.onGround ? JUMP_FORCE : JUMP_FORCE * 0.92;
      if (g.player.onGround) soundFx.jump();
      else soundFx.doubleJump();
      g.player.onGround = false;
      g.player.jumpsLeft -= 1;
    }
  };

  const triggerBlast = () => {
    soundFx.unlock();
    const g = gameRef.current;
    if (g.state !== "playing") {
      soundFx.omniTransform();
      startGame();
      return;
    }
    if (g.blastCooldown > 0 && g.surgeTimer <= 0) return;

    const skin = BEN10_SKINS.find((s) => s.id === appearanceRef.current.skin) || BEN10_SKINS[0];
    g.bolts.push({
      x: g.player.x + g.player.w + 4,
      y: g.player.y + 22,
      vx: 13.5,
      r: g.surgeTimer > 0 ? 11 : 8,
      color: skin.glow || "#39ff14"
    });
    g.blastCooldown = g.surgeTimer > 0 ? 7 : 15;
    soundFx.omniBlast();
  };

  const triggerSurge = () => {
    soundFx.unlock();
    const g = gameRef.current;
    if (g.state !== "playing") {
      soundFx.omniTransform();
      startGame();
      return;
    }
    if (g.surgeCharge < 100 || g.surgeTimer > 0) return;
    g.surgeTimer = 210; // ~3.5s invincibility + rapid fire!
    g.surgeCharge = 0;
    setSurgePct(0);
    soundFx.omniTransform();
    g.popups.push({ x: g.player.x + 20, y: g.player.y - 12, text: "⌚ OMNITRIX SURGE!", color: "#39ff14", life: 45 });
    for (let i = 0; i < 18; i++) {
      g.particles.push({
        x: g.player.x + 18,
        y: g.player.y + 26,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        color: "#39ff14",
        size: 5,
        life: 24
      });
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "ArrowUp" || e.code === "KeyW") {
        e.preventDefault();
        triggerJump();
      } else if (e.code === "Space" || e.code === "KeyZ" || e.code === "KeyF") {
        e.preventDefault();
        triggerBlast();
      } else if (e.code === "ShiftLeft" || e.code === "KeyX" || e.code === "KeyE") {
        e.preventDefault();
        triggerSurge();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();

    const step = (dt) => {
      const g = gameRef.current;
      g.tick += dt;
      if (g.state !== "playing") return;

      const p = g.player;
      g.speed = Math.min(10.2, 5.8 + g.score / 95);
      if (g.invuln > 0) g.invuln = Math.max(0, g.invuln - dt);
      if (g.blastCooldown > 0) g.blastCooldown = Math.max(0, g.blastCooldown - dt);
      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 0.8);

      if (g.surgeTimer > 0) {
        g.surgeTimer = Math.max(0, g.surgeTimer - dt);
      } else if (g.surgeCharge < 100) {
        g.surgeCharge = Math.min(100, g.surgeCharge + dt * 0.28);
        setSurgePct(Math.floor(g.surgeCharge));
      }

      // Player physics
      p.vy += GRAVITY * dt;
      p.y += p.vy * dt;
      if (p.y + p.h >= GROUND_Y) {
        p.y = GROUND_Y - p.h;
        p.vy = 0;
        p.onGround = true;
        p.jumpsLeft = 2;
      }

      // Spawn enemies (flying drone or ground mech-bot)
      g.spawnTimer -= dt;
      if (g.spawnTimer <= 0) {
        const isFlying = Math.random() < 0.48;
        const y = isFlying ? GROUND_Y - (86 + Math.random() * 58) : GROUND_Y - 40;
        g.enemies.push({
          x: W + 30,
          y,
          w: 38,
          h: 38,
          type: isFlying ? "drone" : "mech",
          bob: Math.random() * Math.PI * 2
        });
        g.spawnTimer = Math.max(32, 68 - g.score * 0.08 + Math.random() * 24);
      }

      // Spawn Omnitrix cells / coins
      g.cellTimer -= dt;
      if (g.cellTimer <= 0) {
        const isStar = Math.random() < 0.26;
        g.pickups.push({
          x: W + 24,
          y: GROUND_Y - (42 + Math.random() * 115),
          r: 13,
          kind: isStar ? "star" : "cell"
        });
        g.cellTimer = 34 + Math.random() * 26;
      }

      // Move bolts
      for (const b of g.bolts) {
        b.x += b.vx * dt;
      }
      g.bolts = g.bolts.filter((b) => b.x < W + 40 && !b.dead);

      // Move enemies & check collisions
      for (const en of g.enemies) {
        en.x -= g.speed * dt;
        en.bob += 0.09 * dt;
        const ey = en.type === "drone" ? en.y + Math.sin(en.bob) * 8 : en.y;

        // Check bolts hitting enemy
        for (const b of g.bolts) {
          if (
            !b.dead &&
            !en.dead &&
            b.x + b.r > en.x &&
            b.x - b.r < en.x + en.w &&
            b.y + b.r > ey &&
            b.y - b.r < ey + en.h
          ) {
            b.dead = true;
            en.dead = true;
            g.blasted += 1;
            g.score += 15;
            g.surgeCharge = Math.min(100, g.surgeCharge + 14);
            setSurgePct(Math.floor(g.surgeCharge));
            setBlasted(g.blasted);
            setScore(g.score);
            soundFx.blockBreak();
            callbacksRef.current.onAwardCoins(4);
            g.popups.push({ x: en.x + 18, y: ey, text: "+15 💥 +4🪙", color: "#39ff14", life: 34 });
            for (let i = 0; i < 10; i++) {
              g.particles.push({
                x: en.x + 18,
                y: ey + 18,
                vx: (Math.random() - 0.5) * 7,
                vy: (Math.random() - 0.5) * 7,
                color: i % 2 === 0 ? "#39ff14" : "#f97316",
                size: 5,
                life: 20
              });
            }
          }
        }

        // Check player collision
        if (
          !en.dead &&
          p.x + 6 < en.x + en.w &&
          p.x + p.w - 6 > en.x &&
          p.y + 6 < ey + en.h &&
          p.y + p.h - 4 > ey
        ) {
          if (g.surgeTimer > 0 || p.vy > 1.5) {
            // Surge smash or stomp!
            en.dead = true;
            if (p.vy > 1.5) p.vy = -8.5;
            g.blasted += 1;
            g.score += 15;
            setBlasted(g.blasted);
            setScore(g.score);
            soundFx.stomp();
            callbacksRef.current.onAwardCoins(4);
            g.popups.push({ x: en.x + 18, y: ey, text: "SMASH! +4🪙", color: "#39ff14", life: 32 });
          } else if (g.invuln <= 0) {
            en.dead = true;
            g.hp -= 1;
            g.invuln = 65;
            g.shake = 10;
            soundFx.hurt();
            if (g.hp <= 0) {
              g.state = "lost";
              setStatusText("Omnitrix Recharging!");
              setBest((prev) => {
                const next = Math.max(prev, g.score);
                try {
                  localStorage.setItem("ben10_virat_best", String(next));
                } catch {}
                return next;
              });
              if (g.score >= 90) callbacksRef.current.onCelebrate?.();
            } else {
              setStatusText(`Hero Mode! ${"❤️".repeat(g.hp)}`);
            }
          }
        }
      }
      g.enemies = g.enemies.filter((en) => !en.dead && en.x + en.w > -20);

      // Move pickups
      for (const pk of g.pickups) {
        pk.x -= g.speed * 0.92 * dt;
        const dx = p.x + p.w / 2 - pk.x;
        const dy = p.y + p.h / 2 - pk.y;
        if (Math.hypot(dx, dy) < pk.r + 22) {
          pk.dead = true;
          const pts = pk.kind === "star" ? 20 : 10;
          const coins = pk.kind === "star" ? 5 : 2;
          g.score += pts;
          g.surgeCharge = Math.min(100, g.surgeCharge + (pk.kind === "star" ? 20 : 10));
          setSurgePct(Math.floor(g.surgeCharge));
          setScore(g.score);
          soundFx.coin();
          callbacksRef.current.onAwardCoins(coins);
          g.popups.push({
            x: pk.x,
            y: pk.y - 8,
            text: `+${coins}🪙`,
            color: pk.kind === "star" ? "#facc15" : "#39ff14",
            life: 28
          });
        }
      }
      g.pickups = g.pickups.filter((pk) => !pk.dead && pk.x > -30);

      // Particles & popups
      for (const pt of g.particles) {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
      }
      g.particles = g.particles.filter((pt) => pt.life > 0);

      for (const pop of g.popups) {
        pop.y -= 0.75 * dt;
        pop.life -= dt;
      }
      g.popups = g.popups.filter((pop) => pop.life > 0);
    };

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const g = gameRef.current;
      const zone = getZone(g.score);
      const skin = BEN10_SKINS.find((s) => s.id === appearanceRef.current.skin) || BEN10_SKINS[0];

      ctx.save();
      if (g.shake > 0) {
        ctx.translate((Math.random() - 0.5) * g.shake, (Math.random() - 0.5) * g.shake);
      }

      // Sky gradient
      const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      grad.addColorStop(0, zone.skyTop);
      grad.addColorStop(1, zone.skyBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Sci-fi grid skyline
      ctx.strokeStyle = zone.grid;
      ctx.lineWidth = 1.5;
      const scroll = (g.tick * g.speed * 0.45) % 60;
      for (let x = -scroll; x < W; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GROUND_Y);
        ctx.stroke();
      }
      for (let y = 48; y < GROUND_Y; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Zone badge
      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.fillRect(14, 14, 190, 28);
      ctx.strokeStyle = "#22c55e";
      ctx.lineWidth = 2;
      ctx.strokeRect(14, 14, 190, 28);
      ctx.fillStyle = "#39ff14";
      ctx.font = 'bold 13px "Chakra Petch", sans-serif';
      ctx.textAlign = "left";
      ctx.fillText(`⌚ ${zone.name}`, 24, 33);

      // Ground
      ctx.fillStyle = zone.groundBody;
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = zone.groundTop;
      ctx.fillRect(0, GROUND_Y, W, 8);

      // Pickups
      for (const pk of g.pickups) {
        ctx.save();
        ctx.translate(pk.x, pk.y);
        if (pk.kind === "star") {
          ctx.fillStyle = "#facc15";
          ctx.beginPath();
          ctx.arc(0, 0, pk.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#0f172a";
          ctx.font = "bold 14px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("★", 0, 5);
        } else {
          ctx.fillStyle = "#0f172a";
          ctx.strokeStyle = "#39ff14";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(0, 0, pk.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = "#39ff14";
          ctx.beginPath();
          ctx.moveTo(-6, -6);
          ctx.lineTo(6, -6);
          ctx.lineTo(0, 0);
          ctx.lineTo(6, 6);
          ctx.lineTo(-6, 6);
          ctx.lineTo(0, 0);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // Bolts
      for (const b of g.bolts) {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.r * 1.5, b.r * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, b.r * 0.7, b.r * 0.35, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Enemies (Vilgax Drones / Mechs)
      for (const en of g.enemies) {
        const ey = en.type === "drone" ? en.y + Math.sin(en.bob) * 8 : en.y;
        ctx.fillStyle = en.type === "drone" ? "#7f1d1d" : "#334155";
        ctx.strokeStyle = "#ef4444";
        ctx.lineWidth = 3;
        ctx.fillRect(en.x, ey, en.w, en.h);
        ctx.strokeRect(en.x, ey, en.w, en.h);
        // Red robot eye
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(en.x + 7, ey + 11, 24, 8);
        ctx.fillStyle = "#fde047";
        ctx.fillRect(en.x + 11, ey + 13, 6, 4);
      }

      // Player
      const p = g.player;
      if (g.invuln <= 0 || Math.floor(g.invuln / 5) % 2 === 0) {
        ctx.save();
        if (g.surgeTimer > 0) {
          ctx.strokeStyle = "#39ff14";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.arc(p.x + p.w / 2, p.y + p.h / 2, 34, 0, Math.PI * 2);
          ctx.stroke();
        }
        const legSwing = p.onGround ? Math.sin(g.tick * 0.35) * 4 : 0;

        if (skin.id === "xlr8") {
          // Tail
          ctx.fillStyle = "#0284c7";
          ctx.beginPath();
          ctx.moveTo(p.x + 6, p.y + 38);
          ctx.lineTo(p.x - 14, p.y + 30);
          ctx.lineTo(p.x + 6, p.y + 42);
          ctx.fill();
          // Torso & cone helmet
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(p.x + 5, p.y + 18, p.w - 10, 24);
          ctx.fillStyle = "#0284c7";
          ctx.fillRect(p.x + 12, p.y + 18, 12, 24);
          ctx.fillStyle = "#0f172a";
          ctx.beginPath();
          ctx.moveTo(p.x + 4, p.y + 18);
          ctx.lineTo(p.x + 18, p.y - 4);
          ctx.lineTo(p.x + 32, p.y + 18);
          ctx.closePath();
          ctx.fill();
          // Visor
          ctx.fillStyle = "#38bdf8";
          ctx.fillRect(p.x + 18, p.y + 7, 13, 6);
          // Wheel feet
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath();
          ctx.arc(p.x + 11, p.y + 50, 5, 0, Math.PI * 2);
          ctx.arc(p.x + 25, p.y + 50, 5, 0, Math.PI * 2);
          ctx.fill();
        } else if (skin.id === "heatblast") {
          // Flame crown
          ctx.fillStyle = "#f97316";
          ctx.beginPath();
          ctx.moveTo(p.x + 7, p.y + 5);
          ctx.lineTo(p.x + 14, p.y - 10);
          ctx.lineTo(p.x + 20, p.y - 2);
          ctx.lineTo(p.x + 26, p.y - 11);
          ctx.lineTo(p.x + 30, p.y + 5);
          ctx.fill();
          // Obsidian rock & lava torso
          ctx.fillStyle = "#3b180e";
          ctx.fillRect(p.x + 4, p.y + 18, p.w - 8, 24);
          ctx.fillStyle = "#f97316";
          ctx.fillRect(p.x + 15, p.y + 20, 6, 20);
          ctx.fillStyle = "#3b180e";
          ctx.fillRect(p.x + 7, p.y + 3, p.w - 14, 16);
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(p.x + 20, p.y + 8, 7, 5);
          // Legs
          ctx.fillStyle = "#ea580c";
          ctx.fillRect(p.x + 7, p.y + 42, 9, 12 + legSwing);
          ctx.fillRect(p.x + 20, p.y + 42, 9, 12 - legSwing);
        } else if (skin.id === "diamondhead") {
          // Back crystal spike
          ctx.fillStyle = "#67e8f9";
          ctx.beginPath();
          ctx.moveTo(p.x + 6, p.y + 22);
          ctx.lineTo(p.x - 6, p.y + 6);
          ctx.lineTo(p.x + 14, p.y + 18);
          ctx.fill();
          // Black/white torso
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(p.x + 4, p.y + 18, 14, 24);
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(p.x + 18, p.y + 18, 14, 24);
          // Crystal head
          ctx.fillStyle = "#22d3ee";
          ctx.beginPath();
          ctx.moveTo(p.x + 8, p.y + 18);
          ctx.lineTo(p.x + 8, p.y + 4);
          ctx.lineTo(p.x + 18, p.y - 6);
          ctx.lineTo(p.x + 28, p.y + 4);
          ctx.lineTo(p.x + 28, p.y + 18);
          ctx.fill();
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(p.x + 20, p.y + 8, 6, 4);
          // Crystal blade arm
          ctx.fillStyle = "#a5f3fc";
          ctx.fillRect(p.x + 26, p.y + 24, 15, 6);
          // Legs
          ctx.fillStyle = "#0891b2";
          ctx.fillRect(p.x + 7, p.y + 42, 9, 12 + legSwing);
          ctx.fillRect(p.x + 20, p.y + 42, 9, 12 - legSwing);
        } else if (skin.id === "fourarms") {
          // 4 Crimson Arms
          ctx.fillStyle = "#dc2626";
          ctx.fillRect(p.x - 4, p.y + 16, 8, 14);
          ctx.fillRect(p.x + p.w - 4, p.y + 16, 8, 14);
          ctx.fillRect(p.x - 2, p.y + 28, 7, 12);
          ctx.fillRect(p.x + p.w - 5, p.y + 28, 7, 12);
          // Broad tank torso
          ctx.fillStyle = "#18181b";
          ctx.fillRect(p.x + 3, p.y + 18, p.w - 6, 24);
          ctx.fillStyle = "#f8fafc";
          ctx.fillRect(p.x + 13, p.y + 18, 10, 24);
          ctx.fillStyle = "#b91c1c";
          ctx.fillRect(p.x + 6, p.y + 2, p.w - 12, 16);
          ctx.fillStyle = "#fef08a";
          ctx.fillRect(p.x + 21, p.y + 6, 5, 3);
          ctx.fillRect(p.x + 21, p.y + 11, 6, 4);
          // Legs
          ctx.fillStyle = "#b91c1c";
          ctx.fillRect(p.x + 7, p.y + 42, 9, 12 + legSwing);
          ctx.fillRect(p.x + 20, p.y + 42, 9, 12 - legSwing);
        } else {
          // Human Ben #10
          ctx.fillStyle = skin.jacket;
          ctx.fillRect(p.x + 4, p.y + 20, p.w - 8, 22);
          ctx.fillStyle = skin.stripe;
          ctx.fillRect(p.x + 10, p.y + 20, 6, 22);
          ctx.fillStyle = skin.skin;
          ctx.fillRect(p.x + 6, p.y + 2, p.w - 12, 18);
          ctx.fillStyle = skin.hair;
          ctx.fillRect(p.x + 6, p.y, p.w - 12, 7);
          ctx.fillStyle = skin.eye;
          ctx.fillRect(p.x + 21, p.y + 8, 6, 5);
          ctx.fillStyle = skin.pants;
          ctx.fillRect(p.x + 7, p.y + 42, 9, 12 + legSwing);
          ctx.fillRect(p.x + 20, p.y + 42, 9, 12 - legSwing);
        }
        // Omnitrix glow
        ctx.fillStyle = "#39ff14";
        ctx.fillRect(p.x + 15, p.y + 26, 6, 6);
        ctx.restore();
      }

      // Particles
      for (const pt of g.particles) {
        ctx.globalAlpha = Math.max(0, pt.life / 24);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;

      // Popups
      ctx.textAlign = "center";
      ctx.font = 'bold 15px "Chakra Petch", sans-serif';
      for (const pop of g.popups) {
        ctx.globalAlpha = Math.min(1, pop.life / 16);
        ctx.fillStyle = "#0f172a";
        ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      // Start/Game Over overlay
      if (g.state !== "playing") {
        ctx.fillStyle = "rgba(9, 21, 38, 0.72)";
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        ctx.fillStyle = "#39ff14";
        ctx.font = 'bold 34px "Chakra Petch", "Lilita One", sans-serif';
        ctx.fillText(
          g.state === "lost" ? "HERO TIME COMPLETE! NICE BLAST!" : "OMNITRIX ALIEN BLAST!",
          W / 2,
          H / 2 - 14
        );
        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 17px "Chakra Petch", sans-serif';
        ctx.fillText("Tap anywhere or press BLAST / JUMP to fight Vilgax Drones!", W / 2, H / 2 + 22);
      }

      ctx.restore();
    };

    const loop = (now) => {
      const dt = Math.min(2.2, (now - lastTime) / 16.6667);
      lastTime = now;
      step(dt);
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const makeBtnProps = (name, fn) => ({
    onPointerDown: (e) => {
      e.preventDefault();
      setPressedCtrl((p) => ({ ...p, [name]: true }));
      fn();
    },
    onPointerUp: (e) => {
      e.preventDefault();
      setPressedCtrl((p) => ({ ...p, [name]: false }));
    },
    onPointerCancel: () => setPressedCtrl((p) => ({ ...p, [name]: false })),
    onPointerLeave: () => setPressedCtrl((p) => ({ ...p, [name]: false })),
    onContextMenu: (e) => e.preventDefault()
  });

  return (
    <div className="game-cabinet ben10-cabinet">
      <div className="game-topbar">
        <div className="game-pill">Score: <strong>{score}</strong></div>
        <div className="game-pill">Drones: <strong>{blasted}</strong></div>
        <div className="game-pill">Best: <strong>{best}</strong></div>
        <div className="game-pill">{statusText}</div>
        <button type="button" className="btn-3d btn-green btn-sm" onClick={startGame}>
          ▶ Reset
        </button>
      </div>

      <div className="canvas-wrap ben10-canvas-wrap">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onPointerDown={(e) => {
            e.preventDefault();
            triggerJump();
          }}
        />
      </div>

      <div className="mobile-gamepad">
        <button
          type="button"
          className={`ctrl-btn ctrl-omni-blast ${pressedCtrl.blast ? "is-pressed" : ""}`}
          {...makeBtnProps("blast", triggerBlast)}
        >
          💥 BLAST!
        </button>

        <button
          type="button"
          className={`ctrl-btn ctrl-omni-surge ${pressedCtrl.surge ? "is-pressed" : ""}`}
          {...makeBtnProps("surge", triggerSurge)}
        >
          {surgePct >= 100 ? "⌚ SURGE!" : `⌚ ${surgePct}%`}
        </button>

        <button
          type="button"
          className={`ctrl-btn ctrl-jump ${pressedCtrl.jump ? "is-pressed" : ""}`}
          {...makeBtnProps("jump", triggerJump)}
        >
          ⬆ JUMP
        </button>
      </div>
    </div>
  );
}
