import { useEffect, useRef, useState } from "react";
import { MINI_GAME_LEVELS, SKINS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

const W = 840;
const H = 400;
const GRAVITY = 0.56;
const MOVE_SPEED = 4.4;
const JUMP_FORCE = -10.8;

export function CoinDashGame({ equippedHat, equippedSkin, onAwardCoins, onCelebrate, showToast }) {
  const canvasRef = useRef(null);
  const [levelIdx, setLevelIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem("sba_virat_react_best") || 0);
    } catch {
      return 0;
    }
  });
  const [statusText, setStatusText] = useState("Ready!");
  const [pressedCtrl, setPressedCtrl] = useState({ left: false, right: false, jump: false, stomp: false });

  // Refs synced into game loop without restarting RAF
  const appearanceRef = useRef({ hat: equippedHat, skin: equippedSkin });
  useEffect(() => {
    appearanceRef.current = { hat: equippedHat, skin: equippedSkin };
  }, [equippedHat, equippedSkin]);

  const callbacksRef = useRef({ onAwardCoins, onCelebrate, showToast });
  useEffect(() => {
    callbacksRef.current = { onAwardCoins, onCelebrate, showToast };
  }, [onAwardCoins, onCelebrate, showToast]);

  const gameRef = useRef({
    state: "idle", // idle | playing | won | lost
    levelIdx: 0,
    score: 0,
    hp: 3,
    invuln: 0,
    shake: 0,
    tick: 0,
    keys: { left: false, right: false, jumpQueued: false, stompQueued: false },
    player: { x: 40, y: 310, w: 32, h: 38, vx: 0, vy: 0, onGround: false, jumpsLeft: 2, pounding: false, facing: 1 },
    coins: [],
    blobs: [],
    particles: [],
    popups: []
  });

  const loadLevel = (idx, nextState = "idle") => {
    const lvl = MINI_GAME_LEVELS[idx] || MINI_GAME_LEVELS[0];
    const g = gameRef.current;
    g.levelIdx = idx;
    g.state = nextState;
    g.score = 0;
    g.hp = 3;
    g.invuln = 0;
    g.shake = 0;
    g.player = {
      x: 38,
      y: 310,
      w: 32,
      h: 38,
      vx: 0,
      vy: 0,
      onGround: false,
      jumpsLeft: 2,
      pounding: false,
      facing: 1
    };
    g.coins = lvl.coins.map((c) => ({ ...c, r: c.type === "honey" ? 12 : 10, taken: false }));
    g.blobs = lvl.blobs.map((b) => ({ ...b, w: 28, h: 26, alive: true }));
    g.particles = [];
    g.popups = [];
    setScore(0);
    setStatusText(nextState === "playing" ? "Playing! ❤️❤️❤️" : "Ready!");
  };

  const startOrReset = (targetLevel = levelIdx) => {
    loadLevel(targetLevel, "playing");
  };

  useEffect(() => {
    loadLevel(levelIdx, "idle");
  }, [levelIdx]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const g = gameRef.current;
      if (g.state === "playing" && ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === "ArrowLeft" || e.code === "KeyA") g.keys.left = true;
      if (e.code === "ArrowRight" || e.code === "KeyD") g.keys.right = true;
      if ((e.code === "ArrowUp" || e.code === "KeyW" || e.code === "Space") && !e.repeat) {
        g.keys.jumpQueued = true;
      }
      if ((e.code === "ArrowDown" || e.code === "KeyS") && !e.repeat) {
        g.keys.stompQueued = true;
      }
    };
    const onKeyUp = (e) => {
      const g = gameRef.current;
      if (e.code === "ArrowLeft" || e.code === "KeyA") g.keys.left = false;
      if (e.code === "ArrowRight" || e.code === "KeyD") g.keys.right = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    let rafId = null;

    const addPoints = (pts, hudCoins, label, x, y, color = "#ffca3a") => {
      const g = gameRef.current;
      g.score += pts;
      setScore(g.score);
      setBest((prev) => {
        const nextBest = Math.max(prev, g.score);
        if (nextBest > prev) {
          try {
            localStorage.setItem("sba_virat_react_best", String(nextBest));
          } catch {}
        }
        return nextBest;
      });
      if (hudCoins > 0) callbacksRef.current.onAwardCoins(hudCoins);
      if (label) {
        g.popups.push({ x, y, text: label, color, life: 42 });
      }
    };

    const spawnBurst = (x, y, color, count = 10) => {
      const g = gameRef.current;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 1.5 + Math.random() * 4;
        g.particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1.5, color, life: 24 + Math.random() * 14 });
      }
    };

    const step = () => {
      const g = gameRef.current;
      g.tick += 1;
      if (g.shake > 0) g.shake -= 1;

      g.particles = g.particles.filter((p) => p.life > 0);
      for (const p of g.particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.life -= 1;
      }

      g.popups = g.popups.filter((p) => p.life > 0);
      for (const p of g.popups) {
        p.y -= 0.9;
        p.life -= 1;
      }

      if (g.state !== "playing") return;

      const lvl = MINI_GAME_LEVELS[g.levelIdx];
      const pl = g.player;
      if (g.invuln > 0) g.invuln -= 1;

      if (g.keys.left && !g.keys.right) {
        pl.vx = -MOVE_SPEED;
        pl.facing = -1;
      } else if (g.keys.right && !g.keys.left) {
        pl.vx = MOVE_SPEED;
        pl.facing = 1;
      } else {
        pl.vx *= 0.72;
        if (Math.abs(pl.vx) < 0.2) pl.vx = 0;
      }

      if (g.keys.jumpQueued) {
        g.keys.jumpQueued = false;
        if (pl.jumpsLeft > 0) {
          const isDouble = !pl.onGround && pl.jumpsLeft === 1;
          pl.vy = isDouble ? JUMP_FORCE * 0.92 : JUMP_FORCE;
          pl.onGround = false;
          pl.pounding = false;
          pl.jumpsLeft -= 1;
          if (isDouble) {
            soundFx.doubleJump();
            spawnBurst(pl.x + pl.w / 2, pl.y + pl.h, "#ffffff", 8);
            g.popups.push({ x: pl.x + 16, y: pl.y - 6, text: "DOUBLE!", color: "#ffffff", life: 28 });
          } else {
            soundFx.jump();
            spawnBurst(pl.x + pl.w / 2, pl.y + pl.h, "#d8f3dc", 6);
          }
        }
      }

      // Ground Pound / Stomp mid-air
      if (g.keys.stompQueued) {
        g.keys.stompQueued = false;
        if (!pl.onGround && !pl.pounding) {
          pl.pounding = true;
          pl.vy = 14.5;
          soundFx.pound();
        }
      }

      pl.vy += pl.pounding ? GRAVITY * 1.4 : GRAVITY;
      if (pl.vy > 16) pl.vy = 16;

      pl.x += pl.vx;
      if (pl.x < 0) pl.x = 0;
      if (pl.x + pl.w > W) pl.x = W - pl.w;

      const prevBottom = pl.y + pl.h;
      pl.y += pl.vy;
      const wasPounding = pl.pounding;
      pl.onGround = false;

      for (const plat of lvl.platforms) {
        const withinX = pl.x + pl.w > plat.x + 4 && pl.x < plat.x + plat.w - 4;
        const landed = pl.vy >= 0 && prevBottom <= plat.y + 10 && pl.y + pl.h >= plat.y;
        if (withinX && landed) {
          pl.y = plat.y - pl.h;
          pl.vy = 0;
          pl.onGround = true;
          pl.jumpsLeft = 2;
          if (wasPounding) {
            pl.pounding = false;
            g.shake = 9;
            soundFx.stomp();
            spawnBurst(pl.x + pl.w / 2, pl.y + pl.h, "#ffca3a", 16);
            // Shockwave smashes nearby blobs on the same height
            for (const b of g.blobs) {
              if (!b.alive) continue;
              const dist = Math.hypot(b.x + b.w / 2 - (pl.x + pl.w / 2), b.y + b.h / 2 - (pl.y + pl.h));
              if (dist < 95) {
                b.alive = false;
                spawnBurst(b.x + b.w / 2, b.y + b.h / 2, "#c77dff", 18);
                addPoints(40, 15, "SMASH! +15🪙", b.x + 14, b.y - 8, "#e0aaff");
              }
            }
          }
          break;
        }
      }

      // Collect coins & honey
      for (const c of g.coins) {
        if (c.taken) continue;
        const dist = Math.hypot(pl.x + pl.w / 2 - c.x, pl.y + pl.h / 2 - c.y);
        if (dist < c.r + 18) {
          c.taken = true;
          if (c.type === "honey") {
            soundFx.honey();
            spawnBurst(c.x, c.y, "#ffb703", 14);
            addPoints(25, 10, "+10🪙 HONEY!", c.x, c.y - 10, "#ffca3a");
          } else {
            soundFx.coin();
            spawnBurst(c.x, c.y, "#ffca3a", 8);
            addPoints(10, 5, "+5🪙", c.x, c.y - 8, "#ffca3a");
          }
        }
      }

      // Blobs
      for (const b of g.blobs) {
        if (!b.alive) continue;
        b.x += b.vx;
        if (b.x <= b.minX || b.x + b.w >= b.maxX) b.vx *= -1;

        const overlapX = pl.x + pl.w > b.x + 2 && pl.x < b.x + b.w - 2;
        const overlapY = pl.y + pl.h > b.y + 2 && pl.y < b.y + b.h - 2;

        if (overlapX && overlapY) {
          if (pl.pounding || (pl.vy > 0 && pl.y + pl.h - pl.vy <= b.y + 14)) {
            b.alive = false;
            pl.pounding = false;
            pl.vy = JUMP_FORCE * 0.8;
            pl.jumpsLeft = 1;
            soundFx.stomp();
            spawnBurst(b.x + b.w / 2, b.y + b.h / 2, "#c77dff", 16);
            addPoints(35, 10, "STOMP! +10🪙", b.x + 14, b.y - 8, "#e0aaff");
          } else if (g.invuln === 0) {
            g.hp -= 1;
            g.invuln = 55;
            g.shake = 7;
            pl.vy = -6.5;
            pl.vx = (pl.x < b.x ? -1 : 1) * 5;
            soundFx.hurt();
            setStatusText(g.hp > 0 ? `Playing! ${"❤️".repeat(g.hp)}` : "Oops! Tap to Retry!");
            if (g.hp <= 0) {
              g.state = "lost";
            }
          }
        }
      }

      // Goal Cake
      const hitGoal =
        pl.x + pl.w > lvl.goal.x &&
        pl.x < lvl.goal.x + 42 &&
        pl.y + pl.h > lvl.goal.y &&
        pl.y < lvl.goal.y + 46;

      if (hitGoal) {
        g.state = "won";
        soundFx.fanfare();
        spawnBurst(lvl.goal.x + 20, lvl.goal.y + 20, "#ffca3a", 28);
        addPoints(100, 35, "🎂 CAKE! +35🪙", lvl.goal.x + 20, lvl.goal.y - 12, "#ffca3a");
        setStatusText("🎂 Stage Clear! +35 Coins!");
        callbacksRef.current.onCelebrate();
        callbacksRef.current.showToast(`🎂 Cleared ${lvl.name}! +35 Birthday Coins!`);
      }
    };

    const drawHatInCanvas = (ctx, hatId, px, py, w) => {
      const cx = px + w / 2;
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#2b1d14";
      if (hatId === "crown") {
        ctx.fillStyle = "#ffca3a";
        ctx.beginPath();
        ctx.moveTo(px + 3, py);
        ctx.lineTo(px + 3, py - 11);
        ctx.lineTo(px + 10, py - 5);
        ctx.lineTo(cx, py - 14);
        ctx.lineTo(px + w - 10, py - 5);
        ctx.lineTo(px + w - 3, py - 11);
        ctx.lineTo(px + w - 3, py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (hatId === "explorer") {
        ctx.fillStyle = "#3a86ff";
        ctx.fillRect(px + 3, py - 9, w - 6, 9);
        ctx.strokeRect(px + 3, py - 9, w - 6, 9);
        ctx.fillStyle = "#1d4ed8";
        ctx.fillRect(px + 1, py - 3, w + 4, 4);
      } else if (hatId === "wizard") {
        ctx.fillStyle = "#9d4edd";
        ctx.beginPath();
        ctx.moveTo(cx, py - 18);
        ctx.lineTo(px + 4, py);
        ctx.lineTo(px + w - 4, py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (hatId === "viking") {
        ctx.fillStyle = "#adb5bd";
        ctx.fillRect(px + 4, py - 10, w - 8, 10);
        ctx.strokeRect(px + 4, py - 10, w - 8, 10);
        ctx.fillStyle = "#fff8e7";
        ctx.fillRect(px - 2, py - 12, 6, 6);
        ctx.fillRect(px + w - 4, py - 12, 6, 6);
      } else if (hatId === "halo") {
        ctx.strokeStyle = "#ffd94a";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(cx, py - 10, 12, 4, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#ff595e";
        ctx.beginPath();
        ctx.moveTo(cx, py - 16);
        ctx.lineTo(px + 6, py);
        ctx.lineTo(px + w - 6, py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    };

    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const g = gameRef.current;
      const lvl = MINI_GAME_LEVELS[g.levelIdx];

      ctx.save();
      if (g.shake > 0) {
        ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
      }

      // Sky
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, lvl.skyTop);
      grad.addColorStop(1, lvl.skyBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Anime Sun / Moon Glow
      ctx.fillStyle = "rgba(255, 250, 210, 0.35)";
      ctx.beginPath();
      ctx.arc(135, 86, 48, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 252, 230, 0.72)";
      ctx.beginPath();
      ctx.arc(135, 86, 30, 0, Math.PI * 2);
      ctx.fill();

      // Distant Anime Mountains Silhouette
      ctx.fillStyle = "rgba(28, 16, 40, 0.14)";
      ctx.beginPath();
      ctx.moveTo(0, 360);
      ctx.lineTo(130, 210);
      ctx.lineTo(270, 320);
      ctx.lineTo(430, 185);
      ctx.lineTo(610, 310);
      ctx.lineTo(750, 200);
      ctx.lineTo(840, 300);
      ctx.lineTo(840, 360);
      ctx.closePath();
      ctx.fill();

      // Drifting Sakura Petals inside Game
      ctx.fillStyle = "rgba(244, 114, 182, 0.62)";
      for (let i = 0; i < 8; i++) {
        const px = ((i * 127 - g.tick * 0.9) % (W + 40) + (W + 40)) % (W + 40) - 20;
        const py = ((i * 63 + g.tick * 0.7 + Math.sin(g.tick * 0.04 + i) * 14) % 360);
        ctx.beginPath();
        ctx.ellipse(px, py, 5, 2.8, i + g.tick * 0.02, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cel Clouds
      ctx.fillStyle = "rgba(255,255,255,0.84)";
      [
        [80, 52, 74],
        [350, 38, 88],
        [610, 62, 68]
      ].forEach(([cx, cy, cw]) => {
        const drift = Math.sin(g.tick * 0.012 + cx) * 9;
        ctx.fillRect(cx + drift, cy, cw, 22);
        ctx.fillRect(cx + 14 + drift, cy - 12, cw - 28, 15);
      });

      // Platforms
      for (const p of lvl.platforms) {
        ctx.fillStyle = lvl.platBody;
        ctx.fillRect(p.x, p.y + 6, p.w, p.h - 6);
        ctx.fillStyle = lvl.platTop;
        ctx.fillRect(p.x, p.y, p.w, 8);
        ctx.strokeStyle = "#2b1d14";
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x, p.y, p.w, p.h);
      }

      // Coins & Honey
      for (const c of g.coins) {
        if (c.taken) continue;
        const bobY = c.y + Math.sin(g.tick * 0.1 + c.x) * 3;
        if (c.type === "coin") {
          ctx.beginPath();
          ctx.arc(c.x, bobY, c.r, 0, Math.PI * 2);
          ctx.fillStyle = "#ffca3a";
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = "#7c4d00";
          ctx.stroke();
        } else {
          ctx.fillStyle = "#ffb703";
          ctx.strokeStyle = "#6b4300";
          ctx.lineWidth = 2;
          ctx.fillRect(c.x - 9, bobY - 9, 18, 20);
          ctx.strokeRect(c.x - 9, bobY - 9, 18, 20);
          ctx.fillStyle = "#8d5524";
          ctx.fillRect(c.x - 7, bobY - 13, 14, 5);
        }
      }

      // Purple Honey Blobs
      for (const b of g.blobs) {
        if (!b.alive) continue;
        const sq = Math.sin(g.tick * 0.18) * 2;
        ctx.fillStyle = "#9d4edd";
        ctx.strokeStyle = "#3c096c";
        ctx.lineWidth = 2.5;
        ctx.fillRect(b.x, b.y + sq, b.w, b.h - sq);
        ctx.strokeRect(b.x, b.y + sq, b.w, b.h - sq);
        ctx.fillStyle = "#fff";
        ctx.fillRect(b.x + 5, b.y + 7 + sq, 5, 5);
        ctx.fillRect(b.x + 16, b.y + 7 + sq, 5, 5);
        ctx.fillStyle = "#1a0b2e";
        ctx.fillRect(b.x + 7, b.y + 9 + sq, 2, 2);
        ctx.fillRect(b.x + 18, b.y + 9 + sq, 2, 2);
      }

      // Cake Trophy
      const gx = lvl.goal.x;
      const gy = lvl.goal.y + Math.sin(g.tick * 0.09) * 3;
      ctx.fillStyle = "#fff0f3";
      ctx.strokeStyle = "#590d22";
      ctx.lineWidth = 2.5;
      ctx.fillRect(gx, gy + 16, 40, 28);
      ctx.strokeRect(gx, gy + 16, 40, 28);
      ctx.fillStyle = "#ff4d6d";
      ctx.fillRect(gx, gy + 16, 40, 9);
      ctx.fillStyle = "#3a86ff";
      ctx.fillRect(gx + 17, gy + 4, 6, 12);
      ctx.beginPath();
      ctx.arc(gx + 20, gy + 1, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ffca3a";
      ctx.fill();

      // Player Baaren (Anime Hero Sprite + equipped skin & hat!)
      const pl = g.player;
      const skin = SKINS.find((s) => s.id === appearanceRef.current.skin) || SKINS[0];
      if (g.invuln === 0 || Math.floor(g.invuln / 4) % 2 === 0) {
        if (pl.pounding) {
          // Anime Meteor Stomp Speed-Lines & Aura
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 3;
          ctx.strokeRect(pl.x - 5, pl.y - 5, pl.w + 10, pl.h + 10);
          ctx.beginPath();
          ctx.moveTo(pl.x - 6, pl.y - 26);
          ctx.lineTo(pl.x - 6, pl.y + 8);
          ctx.moveTo(pl.x + pl.w + 6, pl.y - 30);
          ctx.lineTo(pl.x + pl.w + 6, pl.y + 8);
          ctx.stroke();
        }

        // Flowing Anime Scarf Tail
        const tailDir = -pl.facing;
        const flutter = Math.sin(g.tick * 0.35) * 4;
        ctx.fillStyle = skin.scarf;
        ctx.strokeStyle = skin.scarfBorder;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pl.x + pl.w / 2, pl.y + 20);
        ctx.lineTo(pl.x + pl.w / 2 + tailDir * 24, pl.y + 16 + flutter);
        ctx.lineTo(pl.x + pl.w / 2 + tailDir * 19, pl.y + 27 + flutter);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Ears
        ctx.fillStyle = skin.fur;
        ctx.strokeStyle = skin.furDark;
        ctx.lineWidth = 2.5;
        ctx.fillRect(pl.x + 2, pl.y - 5, 8, 8);
        ctx.strokeRect(pl.x + 2, pl.y - 5, 8, 8);
        ctx.fillRect(pl.x + pl.w - 10, pl.y - 5, 8, 8);
        ctx.strokeRect(pl.x + pl.w - 10, pl.y - 5, 8, 8);

        drawHatInCanvas(ctx, appearanceRef.current.hat, pl.x, pl.y, pl.w);

        ctx.fillStyle = skin.fur;
        ctx.strokeStyle = skin.furDark;
        ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
        ctx.strokeRect(pl.x, pl.y, pl.w, pl.h);

        ctx.fillStyle = skin.scarf;
        ctx.fillRect(pl.x - 1, pl.y + 18, pl.w + 2, 6);

        // Sparkly Anime Eyes
        const eyeOffset = pl.facing === 1 ? 4 : -3;
        ctx.fillStyle = "#1c1018";
        ctx.fillRect(pl.x + 8 + eyeOffset, pl.y + 6, 5, 7);
        ctx.fillRect(pl.x + 18 + eyeOffset, pl.y + 6, 5, 7);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(pl.x + 9 + eyeOffset, pl.y + 7, 2.2, 2.5);
        ctx.fillRect(pl.x + 19 + eyeOffset, pl.y + 7, 2.2, 2.5);
      }

      // Particles
      for (const p of g.particles) {
        ctx.globalAlpha = Math.min(1, p.life / 12);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
      }
      ctx.globalAlpha = 1;

      // Popups
      ctx.textAlign = "center";
      ctx.font = 'bold 16px "Fredoka", sans-serif';
      for (const pop of g.popups) {
        ctx.globalAlpha = Math.min(1, pop.life / 18);
        ctx.fillStyle = "#2b1d14";
        ctx.fillText(pop.text, pop.x + 1, pop.y + 1);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      // Overlay
      if (g.state !== "playing") {
        ctx.fillStyle = "rgba(22, 12, 36, 0.64)";
        ctx.fillRect(0, 0, W, H);
        ctx.textAlign = "center";
        ctx.fillStyle = "#fde047";
        ctx.font = 'bold 36px "Bangers", "Fredoka", sans-serif';
        const title =
          g.state === "won"
            ? "VICTORY!! CAKE CLAIMED VIRAT!!"
            : g.state === "lost"
            ? "PURPLE HONEY HIT!! RETRY!!"
            : lvl.name.toUpperCase();
        ctx.fillText(title, W / 2, H / 2 - 14);
        ctx.fillStyle = "#ffffff";
        ctx.font = 'bold 18px "Chakra Petch", "Fredoka", sans-serif';
        ctx.fillText("TAP SCREEN TO START EPISODE!", W / 2, H / 2 + 24);
      }

      ctx.restore();
    };

    const loop = () => {
      step();
      draw();
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Multi-touch controller bindings
  const makeCtrlHandlers = (ctrlName) => {
    const activePointers = new Set();
    return {
      onPointerDown: (e) => {
        e.preventDefault();
        soundFx.unlock();
        if (gameRef.current.state !== "playing") {
          startOrReset(levelIdx);
        }
        activePointers.add(e.pointerId);
        if (e.currentTarget.setPointerCapture) {
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {}
        }
        const g = gameRef.current;
        if (ctrlName === "left") g.keys.left = true;
        if (ctrlName === "right") g.keys.right = true;
        if (ctrlName === "jump") g.keys.jumpQueued = true;
        if (ctrlName === "stomp") g.keys.stompQueued = true;
        setPressedCtrl((prev) => ({ ...prev, [ctrlName]: true }));
      },
      onPointerUp: (e) => {
        e.preventDefault();
        activePointers.delete(e.pointerId);
        if (activePointers.size === 0) {
          const g = gameRef.current;
          if (ctrlName === "left") g.keys.left = false;
          if (ctrlName === "right") g.keys.right = false;
          setPressedCtrl((prev) => ({ ...prev, [ctrlName]: false }));
        }
      },
      onPointerCancel: (e) => {
        e.preventDefault();
        activePointers.delete(e.pointerId);
        if (activePointers.size === 0) {
          const g = gameRef.current;
          if (ctrlName === "left") g.keys.left = false;
          if (ctrlName === "right") g.keys.right = false;
          setPressedCtrl((prev) => ({ ...prev, [ctrlName]: false }));
        }
      },
      onContextMenu: (e) => e.preventDefault()
    };
  };

  const leftHandlers = useRef(null);
  const rightHandlers = useRef(null);
  const jumpHandlers = useRef(null);
  const stompHandlers = useRef(null);
  if (!leftHandlers.current) leftHandlers.current = makeCtrlHandlers("left");
  if (!rightHandlers.current) rightHandlers.current = makeCtrlHandlers("right");
  if (!jumpHandlers.current) jumpHandlers.current = makeCtrlHandlers("jump");
  if (!stompHandlers.current) stompHandlers.current = makeCtrlHandlers("stomp");

  return (
    <div className="tab-view play-view">
      <div className="view-intro compact">
        <span className="section-tag">🎮 COIN DASH ARCADE</span>
        <h2>Baaren's Coin &amp; Stomp Dash</h2>
        <p>Double-jump and hit <strong>STOMP</strong> mid-air to ground-pound Purple Honey blobs!</p>
      </div>

      {/* Stage Picker */}
      <div className="world-chips">
        {MINI_GAME_LEVELS.map((lvl, idx) => (
          <button
            key={lvl.id}
            type="button"
            className={`chip-btn ${levelIdx === idx ? "active" : ""}`}
            onClick={() => {
              soundFx.tap();
              setLevelIdx(idx);
            }}
          >
            {lvl.name}
          </button>
        ))}
      </div>

      <div className="game-cabinet">
        <div className="game-topbar">
          <div className="game-pill">
            Score: <strong>{score}</strong>
          </div>
          <div className="game-pill">
            Best: <strong>{best}</strong>
          </div>
          <div className="game-pill status-pill">{statusText}</div>
          <button type="button" className="btn-3d btn-gold btn-sm" onClick={() => startOrReset(levelIdx)}>
            ▶ Reset
          </button>
        </div>

        <div className="canvas-wrap">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onPointerDown={(e) => {
              if (gameRef.current.state !== "playing") {
                e.preventDefault();
                soundFx.unlock();
                startOrReset(levelIdx);
              }
            }}
          />
        </div>

        <div className="mobile-gamepad">
          <div className="dpad">
            <button
              type="button"
              className={`ctrl-btn ${pressedCtrl.left ? "is-pressed" : ""}`}
              aria-label="Move Left"
              {...leftHandlers.current}
            >
              ◀
            </button>
            <button
              type="button"
              className={`ctrl-btn ${pressedCtrl.right ? "is-pressed" : ""}`}
              aria-label="Move Right"
              {...rightHandlers.current}
            >
              ▶
            </button>
          </div>

          <div className="action-pad">
            <button
              type="button"
              className={`ctrl-btn ctrl-stomp ${pressedCtrl.stomp ? "is-pressed" : ""}`}
              aria-label="Ground Pound Stomp"
              {...stompHandlers.current}
            >
              ⬇ STOMP
            </button>
            <button
              type="button"
              className={`ctrl-btn ctrl-jump ${pressedCtrl.jump ? "is-pressed" : ""}`}
              aria-label="Jump"
              {...jumpHandlers.current}
            >
              ⬆ JUMP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
