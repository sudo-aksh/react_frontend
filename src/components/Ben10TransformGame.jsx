import { useCallback, useEffect, useRef, useState } from "react";
import { Ben10Character, OmnitrixWatchLogo } from "./Ben10Character";
import { soundFx } from "../utils/soundFx";

const ALIENS = [
  {
    id: "heatblast",
    name: "Heatblast",
    emoji: "🔥",
    power: "Pyro Blast",
    color: "#f97316",
    threats: [
      { title: "Ice Giant Attack!", icon: "🧊", detail: "Melt the frozen core!" },
      { title: "Wild Vine Trap!", icon: "🌿", detail: "Burn through the thorns!" }
    ]
  },
  {
    id: "xlr8",
    name: "XLR8",
    emoji: "⚡",
    power: "Turbo Speed",
    color: "#38bdf8",
    threats: [
      { title: "Runaway Bomb!", icon: "💣", detail: "Defuse it in 1 second!" },
      { title: "Fleeing Drone!", icon: "🛸", detail: "Catch it at Mach speed!" }
    ]
  },
  {
    id: "diamondhead",
    name: "Diamondhead",
    emoji: "💎",
    power: "Crystal Shield",
    color: "#22d3ee",
    threats: [
      { title: "Vilgax Laser Beam!", icon: "🔦", detail: "Reflect the laser!" },
      { title: "Meteor Shower!", icon: "☄️", detail: "Raise a crystal wall!" }
    ]
  },
  {
    id: "fourarms",
    name: "Four Arms",
    emoji: "💪",
    power: "Mega Smash",
    color: "#ef4444",
    threats: [
      { title: "Giant Boulder!", icon: "🪨", detail: "Smash it to pieces!" },
      { title: "Locked Steel Gate!", icon: "🤖", detail: "Punch through the mech!" }
    ]
  }
];

function pickNextThreat(prevAlienId = null) {
  const pool = ALIENS.filter((a) => a.id !== prevAlienId);
  const target = pool[Math.floor(Math.random() * pool.length)];
  const threat = target.threats[Math.floor(Math.random() * target.threats.length)];
  return { targetId: target.id, targetName: target.name, targetEmoji: target.emoji, ...threat };
}

export function Ben10TransformGame({
  equippedHat = "proto",
  onAwardCoins,
  onCelebrate,
  showToast
}) {
  const [phase, setPhase] = useState("idle"); // idle | playing | lost
  const [dialIdx, setDialIdx] = useState(0);
  const [activeForm, setActiveForm] = useState("ben");
  const [emote, setEmote] = useState("idle");
  const [flashGreen, setFlashGreen] = useState(false);

  const [score, setScore] = useState(0);
  const [morphs, setMorphs] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [timeLeftPct, setTimeLeftPct] = useState(100);
  const [threat, setThreat] = useState(() => pickNextThreat());
  const [feedback, setFeedback] = useState("Spin the Omnitrix dial & SLAM the watch to transform!");

  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem("ben10_morph_virat_best") || 0);
    } catch {
      return 0;
    }
  });

  const timerRef = useRef(null);
  const deadlineRef = useRef(0);
  const durationRef = useRef(6500);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const threatRef = useRef(threat);
  threatRef.current = threat;
  const heartsRef = useRef(hearts);
  heartsRef.current = hearts;
  const scoreRef = useRef(score);
  scoreRef.current = score;

  const selectedAlien = ALIENS[dialIdx];

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const triggerFlash = useCallback((nextEmote = "cheer") => {
    setFlashGreen(true);
    setEmote(nextEmote);
    setTimeout(() => setFlashGreen(false), 320);
    setTimeout(() => setEmote("idle"), 550);
  }, []);

  const endGame = useCallback(
    (msg) => {
      stopTimer();
      setPhase("lost");
      setFeedback(msg);
      setBest((prev) => {
        const next = Math.max(prev, scoreRef.current);
        try {
          localStorage.setItem("ben10_morph_virat_best", String(next));
        } catch {}
        return next;
      });
      if (scoreRef.current >= 80) {
        onCelebrate?.();
      }
    },
    [onCelebrate, stopTimer]
  );

  const launchThreat = useCallback(
    (currentScore, prevTargetId) => {
      const next = pickNextThreat(prevTargetId);
      setThreat(next);
      // Speeds up smoothly as score rises (6.5s down to 2.7s)
      const ms = Math.max(2700, 6500 - currentScore * 12);
      durationRef.current = ms;
      deadlineRef.current = performance.now() + ms;
      setTimeLeftPct(100);
    },
    []
  );

  useEffect(() => {
    if (phase !== "playing") {
      stopTimer();
      return undefined;
    }

    timerRef.current = setInterval(() => {
      const remaining = deadlineRef.current - performance.now();
      const pct = Math.max(0, (remaining / durationRef.current) * 100);
      setTimeLeftPct(pct);

      if (remaining <= 0) {
        soundFx.hurt();
        const nextHearts = heartsRef.current - 1;
        setHearts(nextHearts);
        setStreak(0);
        if (nextHearts <= 0) {
          endGame("⏰ Omnitrix Timed Out! Great hero run, Virat!");
        } else {
          setFeedback(`⏰ Too slow! Needed ${threatRef.current.targetEmoji} ${threatRef.current.targetName}!`);
          launchThreat(scoreRef.current, threatRef.current.targetId);
        }
      }
    }, 60);

    return stopTimer;
  }, [endGame, launchThreat, phase, stopTimer]);

  const startGame = () => {
    soundFx.unlock();
    soundFx.omniTransform();
    setScore(0);
    setMorphs(0);
    setStreak(0);
    setHearts(3);
    setActiveForm("ben");
    setPhase("playing");
    setFeedback("Quick! Dial the matching alien & SLAM the Omnitrix!");
    launchThreat(0, null);
  };

  const spinDial = (dir) => {
    soundFx.unlock();
    soundFx.omniDial();
    setDialIdx((prev) => (prev + dir + ALIENS.length) % ALIENS.length);
  };

  const selectAlienDirect = (idx) => {
    soundFx.unlock();
    soundFx.omniDial();
    setDialIdx(idx);
  };

  const slamOmnitrix = useCallback(() => {
    soundFx.unlock();
    const chosen = ALIENS[dialIdx];

    // Free morph mode when idle
    if (phaseRef.current !== "playing") {
      setActiveForm(chosen.id);
      soundFx.omniTransform();
      triggerFlash("jump");
      setFeedback(`⌚ Transformed into ${chosen.emoji} ${chosen.name}! Press START for Challenge Mode!`);
      return;
    }

    // Active Mission Check
    if (chosen.id === threatRef.current.targetId) {
      const nextStreak = streak + 1;
      const bonus = nextStreak >= 5 ? 10 : 0;
      const pts = 20 + nextStreak * 5 + bonus;
      const coinsEarned = nextStreak >= 5 ? 5 : 3;
      const nextScore = score + pts;

      setActiveForm(chosen.id);
      setScore(nextScore);
      setMorphs((m) => m + 1);
      setStreak(nextStreak);
      soundFx.omniTransform();
      triggerFlash("cheer");
      onAwardCoins?.(coinsEarned);

      if (nextStreak === 5) {
        showToast("⌚ MASTER CONTROL! 5x Streak (+5🪙 per morph)!");
      }
      setFeedback(`✅ ${chosen.emoji} ${chosen.name} crushed it! +${pts} pts (+${coinsEarned}🪙)`);
      launchThreat(nextScore, chosen.id);
    } else {
      soundFx.hurt();
      triggerFlash("idle");
      const nextHearts = hearts - 1;
      setHearts(nextHearts);
      setStreak(0);
      if (nextHearts <= 0) {
        endGame(`💥 Wrong alien (${chosen.name})! Needed ${threatRef.current.targetName}!`);
      } else {
        setFeedback(
          `❌ ${chosen.emoji} ${chosen.name} didn't work! Need ${threatRef.current.targetEmoji} ${threatRef.current.targetName}!`
        );
      }
    }
  }, [dialIdx, endGame, hearts, launchThreat, onAwardCoins, score, showToast, streak, triggerFlash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.code === "ArrowLeft" || e.code === "KeyA") {
        e.preventDefault();
        spinDial(-1);
      } else if (e.code === "ArrowRight" || e.code === "KeyD") {
        e.preventDefault();
        spinDial(1);
      } else if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        slamOmnitrix();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [slamOmnitrix]);

  const activeAlienObj = ALIENS.find((a) => a.id === activeForm);

  return (
    <div className="game-cabinet ben10-cabinet morph-cabinet">
      <div className="game-topbar">
        <div className="game-pill">Score: <strong>{score}</strong></div>
        <div className="game-pill">Morphs: <strong>{morphs}</strong></div>
        <div className="game-pill">Streak: <strong>{streak}x</strong></div>
        <div className="game-pill">Best: <strong>{best}</strong></div>
        <div className="game-pill">{"❤️".repeat(Math.max(0, hearts)) || "💔"}</div>
      </div>

      {/* Threat Prompt Bar */}
      <div className="morph-threat-card">
        {phase === "playing" ? (
          <>
            <div className="morph-threat-row">
              <span className="morph-threat-icon">{threat.icon}</span>
              <div className="morph-threat-text">
                <strong>{threat.title}</strong>
                <span>
                  {threat.detail} → Counter: <b>{threat.targetEmoji} {threat.targetName}</b>
                </span>
              </div>
            </div>
            <div className="morph-timer-track" aria-label="Time remaining">
              <div
                className={`morph-timer-fill ${timeLeftPct < 30 ? "danger" : ""}`}
                style={{ width: `${timeLeftPct}%` }}
              />
            </div>
          </>
        ) : (
          <div className="morph-idle-banner">
            <div>
              <strong>
                {phase === "lost" ? `🏁 Final Score: ${score} (${morphs} Morphs)` : "⌚ OMNITRIX ALIEN CHANGING GAME"}
              </strong>
              <p>Dial the right alien &amp; slam the Omnitrix before time runs out!</p>
            </div>
            <button type="button" className="btn-3d btn-gold btn-sm" onClick={startGame}>
              ▶ {phase === "lost" ? "Play Again" : "Start Hero Time"}
            </button>
          </div>
        )}
      </div>

      {/* Live Transformation Stage */}
      <div className={`morph-stage ${flashGreen ? "omni-flash" : ""}`}>
        <div className="morph-hero-col" data-form={activeForm}>
          <Ben10Character hatId={equippedHat} skinId={activeForm} size={162} emote={emote} />
          <span className="morph-form-badge">
            {activeAlienObj ? `${activeAlienObj.emoji} ${activeAlienObj.name} • ${activeAlienObj.power}` : "🟢 Ben #10 (Human)"}
          </span>
        </div>

        {/* Interactive Omnitrix Dial */}
        <div className="morph-dial-col">
          <div className="alien-selector-strip" role="radiogroup" aria-label="Select alien DNA">
            {ALIENS.map((alien, idx) => (
              <button
                key={alien.id}
                type="button"
                role="radio"
                aria-checked={idx === dialIdx}
                className={`alien-chip ${idx === dialIdx ? "selected" : ""}`}
                onClick={() => selectAlienDirect(idx)}
              >
                <span className="alien-chip-emoji">{alien.emoji}</span>
                <span className="alien-chip-name">{alien.name}</span>
              </button>
            ))}
          </div>

          <div className="omnitrix-controls-row">
            <button
              type="button"
              className="btn-3d btn-blue btn-sm dial-spin-btn"
              onClick={() => spinDial(-1)}
              aria-label="Rotate Omnitrix left"
            >
              ◀ Dial
            </button>

            <button
              type="button"
              className="omnitrix-slam-btn"
              onClick={slamOmnitrix}
              aria-label={`Slam Omnitrix to transform into ${selectedAlien.name}`}
            >
              <OmnitrixWatchLogo size={64} />
              <span>SLAM! ({selectedAlien.emoji})</span>
            </button>

            <button
              type="button"
              className="btn-3d btn-blue btn-sm dial-spin-btn"
              onClick={() => spinDial(1)}
              aria-label="Rotate Omnitrix right"
            >
              Dial ▶
            </button>
          </div>
        </div>
      </div>

      <div className="morph-feedback" role="status">
        {feedback}
      </div>
    </div>
  );
}
