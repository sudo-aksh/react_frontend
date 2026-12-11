import { useEffect, useRef, useState } from "react";
import { MC_SKINS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

const W = 840;
const H = 380;
const GROUND_Y = 316;
const GRAVITY = 0.62;
const JUMP_FORCE = -11.8;

function getBiome(distance) {
  if (distance < 350) {
    return {
      name: "Overworld",
      skyTop: "#38bdf8",
      skyBot: "#bae6fd",
      topBlock: "#5d8731",
      dirtBlock: "#78553a",
      hill: "rgba(45, 106, 79, 0.22)"
    };
  }
  if (distance < 750) {
    return {
      name: "Lush Caves",
      skyTop: "#0f172a",
      skyBot: "#164e63",
      topBlock: "#22d3ee",
      dirtBlock: "#334155",
      hill: "rgba(34, 211, 238, 0.14)"
    };
  }
  return {
    name: "Nether Fortress",
    skyTop: "#450a0a",
    skyBot: "#991b1b",
    topBlock: "#dc2626",
    dirtBlock: "#292524",
    hill: "rgba(251, 146, 60, 0.18)"
  };
}

export function MinecraftRunnerGame({
  equippedHat = "diamond",
  equippedSkin = "steve",
  onAwardCoins,
  onCelebrate,
  showToast
}) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [distance, setDistance] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem("mc_runner_virat_best") || 0);
    } catch {
      return 0;
    }
  });
  const [statusText, setStatusText] = useState("Ready!");
  const [dashReadyPct, setDashReadyPct] = useState(100);
  const [pressedCtrl, setPressedCtrl] = useState({ jump: false, dash: false, drop: false });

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
    distance: 0,
    hp: 3,
    invuln: 0,
    shake: 0,
    tick: 0,
    speed: 6.2,
    spawnTimer: 45,
    gemTimer: 30,
    dashTimer: 0,
    dashCooldown: 0,
    player: { x: 110, y: GROUND_Y - 52, w: 36, h: 52, vy: 0, onGround: true, jumpsLeft: 2, dropping: false },
    obstacles: [],
    pickups: [],
    particles: [],
    popups: []
  });

  const startGame = () => {
    const g = gameRef.current;
    g.state = "playing";
    g.score = 0;
    g.distance = 0;
    g.hp = 3;
    g.invuln = 0;
    g.shake = 0;
    g.speed = 6.2;
    g.spawnTimer = 40;
    g.gemTimer = 25;
    g.dashTimer = 0;
    g.dashCooldown = 0;
    g.player = { x: 110, y: GROUND_Y - 52, w: 36, h: 52, vy: 0, onGround: true, jumpsLeft: 2, dropping: false };
    g.obstacles = [];
    g.pickups = [];
    g.particles = [];
    g.popups = [];
    setScore(0);
    setDistance(0);
    setDashReadyPct(100);
    setStatusText("Running! ❤️❤️❤️");
  };

  const triggerJump = () => {
    soundFx.unlock();
    const g = gameRef.current;
    if (g.state !== "playing") {
      startGame();
      return;
    }
    const pl = g.player;
    if (pl.jumpsLeft > 0) {
      const isDouble = !pl.onGround && pl.jumpsLeft === 1;
      pl.vy = isDouble ? JUMP_FORCE * 0.92 : JUMP_FORCE;
      pl.onGround = false;
      pl.dropping = false;
      pl.jumpsLeft -= 1;
      if (isDouble) {
        soundFx.doubleJump();
        g.popups.push({ x: pl.x + 18, y: pl.y - 8, text: "DOUBLE!", color: "#22d3ee", life: 26 });
      } else {
        soundFx.jump();
      }
      for (let i = 0; i < 6; i++) {
        g.particles.push({
          x: pl.x + 18,
          y: pl.y + pl.h,
          vx: (Math.random() - 0.8) * 3.5,
          vy: -Math.random() * 2.5,
          color: "#d6d3d1",
          life: 18
        });
      }
    }
  };

  const triggerDash = () => {
    soundFx.unlock();
    const g = gameRef.current;
    if (g.state !== "playing") {
      startGame();
      return;
    }
    if (g.dashCooldown <= 0) {
      g.dashTimer = 26;
      g.dashCooldown = 110;
      g.player.vy = Math.min(g.player.vy, 0);
      soundFx.craftSuccess();
      g.popups.push({ x: g.player.x + 24, y: g.player.y - 12, text: "⚡ DIAMOND DASH!", color: "#22d3ee", life: 34 });
    }
  };

  const triggerDrop = () => {
    soundFx.unlock();
    const g = gameRef.current;
    if (g.state !== "playing") return;
    if (!g.player.onGround && !g.player.dropping) {
      g.player.dropping = true;
      g.player.vy = 15;
      soundFx.pound();
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const g = gameRef.current;
      if (g.state === "playing" && ["Space", "ArrowUp", "ArrowDown", "ArrowRight"].includes(e.code)) {
        e.preventDefault();
      }
      if ((e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") && !e.repeat) {
        triggerJump();
      }
      if ((e.code === "ArrowRight" || e.code === "KeyD" || e.code === "ShiftLeft") && !e.repeat) {
        triggerDash();
      }
      if ((e.code === "ArrowDown" || e.code === "KeyS") && !e.repeat) {
        triggerDrop();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();

    const addPoints = (pts, hudCoins, label, x, y, color = "#facc15") => {
      const g = gameRef.current;
      g.score += pts;
      setScore(g.score);
      setBest((prev) => {
        const next = Math.max(prev, g.score);
        if (next > prev) {
          try {
            localStorage.setItem("mc_runner_virat_best", String(next));
          } catch {}
        }
        return next;
      });
      if (hudCoins > 0) callbacksRef.current.onAwardCoins(hudCoins);
      if (label) g.popups.push({ x, y, text: label, color, life: 36 });
    };

    const spawnBurst = (x, y, color, count = 10) => {
      const g = gameRef.current;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 1.5 + Math.random() * 4.5;
        g.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1.5, color, life: 22 + Math.random() * 14 });
      }
    };

    const step = (dt) => {
      const g = gameRef.current;
      g.tick += dt;
      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt);

      g.particles = g.particles.filter((p) => p.life > 0);
      for (const p of g.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.16 * dt;
        p.life -= dt;
      }

      g.popups = g.popups.filter((p) => p.life > 0);
      for (const p of g.popups) {
        p.y -= 0.9 * dt;
        p.life -= dt;
      }

      if (g.state !== "playing") return;

      const pl = g.player;
      if (g.invuln > 0) g.invuln = Math.max(0, g.invuln - dt);

      if (g.dashTimer > 0) {
        g.dashTimer = Math.max(0, g.dashTimer - dt);
        if (Math.random() < 0.7) {
          g.particles.push({
            x: pl.x,
            y: pl.y + Math.random() * pl.h,
            vx: -4,
            vy: (Math.random() - 0.5) * 1.5,
            color: "#22d3ee",
            life: 14
          });
        }
      }
      if (g.dashCooldown > 0) {
        g.dashCooldown = Math.max(0, g.dashCooldown - dt);
        setDashReadyPct(Math.round(((110 - g.dashCooldown) / 110) * 100));
      } else {
        setDashReadyPct(100);
      }

      const activeSpeed = (g.speed + (g.dashTimer > 0 ? 5.5 : 0)) * dt;
      g.distance += activeSpeed * 0.16;
      const distInt = Math.floor(g.distance);
      setDistance(distInt);
      g.speed = Math.min(11.4, 6.2 + g.distance * 0.0045);

      // Milestone celebration every 500m
      if (distInt > 0 && distInt % 500 === 0 && g.tick % 20 < 2) {
        callbacksRef.current.onCelebrate();
      }

      // Player physics
      pl.vy += (pl.dropping ? GRAVITY * 1.55 : GRAVITY) * dt;
      if (pl.vy > 16) pl.vy = 16;
      pl.y += pl.vy * dt;

      if (pl.y + pl.h >= GROUND_Y) {
        pl.y = GROUND_Y - pl.h;
        pl.vy = 0;
        pl.onGround = true;
        pl.jumpsLeft = 2;
        if (pl.dropping) {
          pl.dropping = false;
          g.shake = 6;
          soundFx.blockBreak();
          spawnBurst(pl.x + 18, GROUND_Y, "#a8a29e", 10);
        }
      }

      // Spawn Obstacles
      g.spawnTimer -= dt;
      if (g.spawnTimer <= 0) {
        const roll = Math.random();
        if (roll < 0.42) {
          // Creeper
          g.obstacles.push({ type: "creeper", x: W + 20, y: GROUND_Y - 44, w: 34, h: 44, alive: true });
        } else if (roll < 0.78) {
          // TNT Block
          g.obstacles.push({ type: "tnt", x: W + 20, y: GROUND_Y - 38, w: 38, h: 38, alive: true });
        } else {
          // Flying Phantom / Ghast Fireball (higher up or mid-air)
          const high = Math.random() < 0.5 ? GROUND_Y - 96 : GROUND_Y - 46;
          g.obstacles.push({ type: "phantom", x: W + 20, y: high, w: 40, h: 26, alive: true });
        }
        g.spawnTimer = Math.max(46, 86 - g.distance * 0.03) + Math.random() * 34;
      }

      // Spawn Gems / Golden Apples / Cake
      g.gemTimer -= dt;
      if (g.gemTimer <= 0) {
        const roll = Math.random();
        const type = roll < 0.1 ? "cake" : roll < 0.25 ? "apple" : roll < 0.6 ? "diamond" : "emerald";
        const py = GROUND_Y - (42 + Math.random() * 105);
        g.pickups.push({ type, x: W + 20, y: py, r: 14, taken: false });
        g.gemTimer = 34 + Math.random() * 26;
      }

      // Move & Collide Pickups
      for (const pk of g.pickups) {
        if (pk.taken) continue;
        pk.x -= activeSpeed;
        const dist = Math.hypot(pl.x + pl.w / 2 - pk.x, pl.y + pl.h / 2 - pk.y);
        if (dist < pk.r + 22) {
          pk.taken = true;
          if (pk.type === "cake") {
            soundFx.fanfare();
            spawnBurst(pk.x, pk.y, "#ff4d6d", 18);
            addPoints(50, 15, "🎂 +15🪙 CAKE!", pk.x, pk.y - 10, "#facc15");
          } else if (pk.type === "apple") {
            soundFx.honey();
            if (g.hp < 3) {
              g.hp += 1;
              setStatusText(`Running! ${"❤️".repeat(g.hp)}`);
            }
            spawnBurst(pk.x, pk.y, "#facc15", 14);
            addPoints(25, 8, "🍎 +8🪙 +❤️!", pk.x, pk.y - 10, "#fde047");
          } else if (pk.type === "diamond") {
            soundFx.xpOrb();
            spawnBurst(pk.x, pk.y, "#22d3ee", 12);
            addPoints(15, 5, "💎 +5🪙", pk.x, pk.y - 10, "#22d3ee");
          } else {
            soundFx.coin();
            spawnBurst(pk.x, pk.y, "#4ade80", 10);
            addPoints(10, 3, "💚 +3🪙", pk.x, pk.y - 10, "#4ade80");
          }
        }
      }
      g.pickups = g.pickups.filter((pk) => !pk.taken && pk.x > -40);

      // Move & Collide Obstacles
      for (const ob of g.obstacles) {
        if (!ob.alive) continue;
        ob.x -= activeSpeed + (ob.type === "phantom" ? 1.4 * dt : 0);

        const hitX = pl.x + pl.w - 4 > ob.x + 3 && pl.x + 4 < ob.x + ob.w - 3;
        const hitY = pl.y + pl.h - 2 > ob.y + 3 && pl.y + 4 < ob.y + ob.h - 2;

        if (hitX && hitY) {
          const stomping = pl.vy > 0 && pl.y + pl.h - pl.vy * dt <= ob.y + 18;
          if (g.dashTimer > 0) {
            ob.alive = false;
            g.shake = 5;
            soundFx.blockBreak();
            spawnBurst(ob.x + ob.w / 2, ob.y + ob.h / 2, "#22d3ee", 16);
            addPoints(30, 8, "⚡ SMASH! +8🪙", ob.x, ob.y - 10, "#22d3ee");
          } else if (stomping && ob.type !== "tnt") {
            ob.alive = false;
            pl.vy = JUMP_FORCE * 0.82;
            pl.jumpsLeft = 1;
            pl.dropping = false;
            soundFx.stomp();
            spawnBurst(ob.x + ob.w / 2, ob.y + ob.h / 2, "#4ade80", 14);
            addPoints(25, 6, "BONK! +6🪙", ob.x, ob.y - 10, "#4ade80");
          } else if (g.invuln <= 0) {
            ob.alive = false;
            g.hp -= 1;
            g.invuln = 60;
            g.shake = 10;
            if (ob.type === "tnt" || ob.type === "creeper") soundFx.explode();
            else soundFx.hurt();
            spawnBurst(ob.x + ob.w / 2, ob.y + ob.h / 2, "#ef4444", 18);
            setStatusText(g.hp > 0 ? `Running! ${"❤️".repeat(g.hp)}` : "Game Over! Tap to Retry!");
            if (g.hp <= 0) {
              g.state = "lost";
            }
          }
        }
      }
      g.obstacles = g.obstacles.filter((ob) => ob.alive && ob.x > -60);
    };

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const g = gameRef.current;
      const biome = getBiome(g.distance);

      ctx.save();
      if (g.shake > 0) {
        ctx.translate((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
      }

      // Sky
      const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
      grad.addColorStop(0, biome.skyTop);
      grad.addColorStop(1, biome.skyBot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Blocky Sun
      ctx.fillStyle = "#fde047";
      ctx.fillRect(720, 34, 46, 46);

      // Parallax Blocky Hills
      ctx.fillStyle = biome.hill;
      const hillShift = (g.distance * 2.5) % 280;
      for (let hx = -hillShift; hx < W + 280; hx += 280) {
        ctx.fillRect(hx, GROUND_Y - 70, 120, 70);
        ctx.fillRect(hx + 30, GROUND_Y - 105, 60, 35);
        ctx.fillRect(hx + 150, GROUND_Y - 48, 95, 48);
      }

      // Pixel Clouds
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      const cloudShift = (g.distance * 1.4) % 320;
      for (let cx = -cloudShift; cx < W + 320; cx += 320) {
        ctx.fillRect(cx + 40, 56, 86, 22);
        ctx.fillRect(cx + 62, 42, 46, 16);
      }

      // Scrolling Ground Blocks
      const tileOffset = (g.distance * 6) % 32;
      ctx.fillStyle = biome.dirtBlock;
      ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
      ctx.fillStyle = biome.topBlock;
      ctx.fillRect(0, GROUND_Y, W, 14);
      ctx.strokeStyle = "#18181b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      for (let tx = -tileOffset; tx < W + 32; tx += 32) {
        ctx.strokeStyle = "rgba(0,0,0,0.16)";
        ctx.strokeRect(tx, GROUND_Y, 32, 14);
        ctx.strokeRect(tx, GROUND_Y + 14, 32, 50);
      }

      // Pickups
      for (const pk of g.pickups) {
        const py = pk.y + Math.sin(g.tick * 0.14 + pk.x * 0.05) * 4;
        if (pk.type === "diamond" || pk.type === "emerald") {
          ctx.fillStyle = pk.type === "diamond" ? "#22d3ee" : "#4ade80";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(pk.x, py - 12);
          ctx.lineTo(pk.x + 11, py);
          ctx.lineTo(pk.x, py + 12);
          ctx.lineTo(pk.x - 11, py);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (pk.type === "apple") {
          ctx.fillStyle = "#facc15";
          ctx.strokeStyle = "#78350f";
          ctx.lineWidth = 2.5;
          ctx.fillRect(pk.x - 10, py - 9, 20, 20);
          ctx.strokeRect(pk.x - 10, py - 9, 20, 20);
          ctx.fillStyle = "#78350f";
          ctx.fillRect(pk.x - 2, py - 14, 4, 6);
        } else {
          // Cake Block
          ctx.fillStyle = "#fff1f2";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 2.5;
          ctx.fillRect(pk.x - 13, py - 10, 26, 22);
          ctx.strokeRect(pk.x - 13, py - 10, 26, 22);
          ctx.fillStyle = "#ff4d6d";
          ctx.fillRect(pk.x - 13, py - 10, 26, 7);
        }
      }

      // Obstacles
      for (const ob of g.obstacles) {
        if (ob.type === "creeper") {
          ctx.fillStyle = "#22c55e";
          ctx.strokeStyle = "#14532d";
          ctx.lineWidth = 2.5;
          ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
          ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
          ctx.fillStyle = "#111827";
          ctx.fillRect(ob.x + 6, ob.y + 8, 6, 6);
          ctx.fillRect(ob.x + 22, ob.y + 8, 6, 6);
          ctx.fillRect(ob.x + 12, ob.y + 15, 10, 10);
          ctx.fillRect(ob.x + 8, ob.y + 20, 18, 7);
        } else if (ob.type === "tnt") {
          ctx.fillStyle = "#ef4444";
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 2.5;
          ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
          ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(ob.x + 2, ob.y + 12, ob.w - 4, 14);
          ctx.fillStyle = "#18181b";
          ctx.font = 'bold 10px "Chakra Petch", sans-serif';
          ctx.textAlign = "center";
          ctx.fillText("TNT", ob.x + ob.w / 2, ob.y + 23);
        } else {
          // Phantom
          const flap = Math.sin(g.tick * 0.25) * 4;
          ctx.fillStyle = "#4338ca";
          ctx.strokeStyle = "#1e1b4b";
          ctx.lineWidth = 2;
          ctx.fillRect(ob.x, ob.y + flap, ob.w, 16);
          ctx.strokeRect(ob.x, ob.y + flap, ob.w, 16);
          ctx.fillStyle = "#4ade80";
          ctx.fillRect(ob.x + 5, ob.y + 4 + flap, 6, 4);
        }
      }

      // Blocky Minecraft Player
      const pl = g.player;
      const skin = MC_SKINS.find((s) => s.id === appearanceRef.current.skin) || MC_SKINS[0];
      if (g.invuln === 0 || Math.floor(g.invuln / 4) % 2 === 0) {
        if (g.dashTimer > 0) {
          ctx.strokeStyle = "#22d3ee";
          ctx.lineWidth = 4;
          ctx.strokeRect(pl.x - 5, pl.y - 5, pl.w + 10, pl.h + 10);
        }
        const legSwing = pl.onGround ? Math.sin(g.tick * 0.35) * 5 : 4;
        // Legs
        ctx.fillStyle = skin.pants;
        ctx.strokeStyle = "#18181b";
        ctx.lineWidth = 2;
        ctx.fillRect(pl.x + 6, pl.y + 34, 11, 18 + (legSwing > 0 ? 0 : -3));
        ctx.strokeRect(pl.x + 6, pl.y + 34, 11, 18 + (legSwing > 0 ? 0 : -3));
        ctx.fillRect(pl.x + 19, pl.y + 34, 11, 18 + (legSwing < 0 ? 0 : -3));
        ctx.strokeRect(pl.x + 19, pl.y + 34, 11, 18 + (legSwing < 0 ? 0 : -3));

        // Torso
        ctx.fillStyle = skin.shirt;
        ctx.fillRect(pl.x + 5, pl.y + 18, 26, 18);
        ctx.strokeRect(pl.x + 5, pl.y + 18, 26, 18);

        // Head
        ctx.fillStyle = skin.skin;
        ctx.fillRect(pl.x + 6, pl.y, 24, 18);
        ctx.strokeRect(pl.x + 6, pl.y, 24, 18);

        // Helmet / Hair
        const hat = appearanceRef.current.hat;
        const helmColor =
          hat === "diamond"
            ? "#22d3ee"
            : hat === "gold"
            ? "#facc15"
            : hat === "iron"
            ? "#cbd5e1"
            : hat === "netherite"
            ? "#52525b"
            : hat === "leather"
            ? "#ef4444"
            : skin.hair;
        ctx.fillStyle = helmColor;
        ctx.fillRect(pl.x + 5, pl.y - 3, 26, 8);
        ctx.strokeRect(pl.x + 5, pl.y - 3, 26, 8);

        // Eyes
        ctx.fillStyle = skin.eye;
        ctx.fillRect(pl.x + 21, pl.y + 7, 5, 4);
      }

      // Biome Tag in Canvas
      ctx.fillStyle = "rgba(24, 24, 27, 0.72)";
      ctx.fillRect(12, 12, 160, 26);
      ctx.fillStyle = "#4ade80";
      ctx.textAlign = "left";
      ctx.font = 'bold 13px "Chakra Petch", sans-serif';
      ctx.fillText(`BIOME: ${biome.name.toUpperCase()}`, 22, 30);

      // Particles
      for (const p of g.particles) {
        ctx.globalAlpha = Math.min(1, p.life / 12);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
      }
      ctx.globalAlpha = 1;

      // Popups
      ctx.textAlign = "center";
      ctx.font = 'bold 15px "Chakra Petch", sans-serif';
      for (const pop of g.popups) {
        ctx.globalAlpha = Math.min(1, pop.life / 16);
        ctx.fillStyle = "#18181b";
        ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      // Overlay
      if (g.state !== "playing") {
        ctx.fillStyle = "rgba(24, 24, 27, 0.62)";
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        ctx.fillStyle = "#4ade80";
        ctx.font = 'bold 34px "Pixelify Sans", "Chakra Petch", sans-serif';
        ctx.fillText(
          g.state === "lost" ? "GAME OVER! NICE RUN VIRAT!" : "MINECRAFT RUNNER DASH!",
          W / 2,
          H / 2 - 14
        );
        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 17px "Chakra Petch", sans-serif';
        ctx.fillText("Tap anywhere or press JUMP to run!", W / 2, H / 2 + 22);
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
    <div className="game-cabinet mc-cabinet">
      <div className="game-topbar">
        <div className="game-pill">Score: <strong>{score}</strong></div>
        <div className="game-pill">Dist: <strong>{distance}m</strong></div>
        <div className="game-pill">Best: <strong>{best}</strong></div>
        <div className="game-pill">{statusText}</div>
        <button type="button" className="btn-3d btn-green btn-sm" onClick={startGame}>
          ▶ Reset
        </button>
      </div>

      <div className="canvas-wrap mc-canvas-wrap">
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
          className={`ctrl-btn ctrl-stomp ${pressedCtrl.drop ? "is-pressed" : ""}`}
          {...makeBtnProps("drop", triggerDrop)}
        >
          ⬇ DROP
        </button>

        <button
          type="button"
          className={`ctrl-btn ctrl-dash ${pressedCtrl.dash ? "is-pressed" : ""}`}
          {...makeBtnProps("dash", triggerDash)}
        >
          {dashReadyPct >= 100 ? "⚡ DASH!" : `⚡ ${dashReadyPct}%`}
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
