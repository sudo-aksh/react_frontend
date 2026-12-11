import { useEffect, useRef, useState } from "react";
import { MC_ORES } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

const PICKAXES = [
  { id: "wood", name: "Wooden Pickaxe", emoji: "🪵", power: 1, cost: 0 },
  { id: "iron", name: "Iron Pickaxe", emoji: "🪨", power: 2, cost: 8 },
  { id: "diamond", name: "Diamond Pickaxe", emoji: "💎", power: 4, cost: 18 }
];

function OreBlockSvg({ ore, hp, maxHp }) {
  const dmgRatio = 1 - hp / maxHp;
  const isCake = ore.id === "cake";

  return (
    <svg viewBox="0 0 120 120" width="132" height="132" className="mc-block-svg" aria-hidden="true">
      {/* Main Cube Face */}
      <rect x="8" y="8" width="104" height="104" fill={ore.color} stroke="#18181b" strokeWidth="5" />
      {/* Pixel Texture Shading */}
      <rect x="8" y="8" width="104" height="18" fill={ore.accent} />
      <rect x="8" y="94" width="104" height="18" fill="rgba(0,0,0,0.22)" />

      {isCake ? (
        <>
          <rect x="8" y="8" width="104" height="28" fill="#ffffff" stroke="#18181b" strokeWidth="4" />
          <rect x="20" y="36" width="16" height="14" fill="#ffffff" />
          <rect x="52" y="36" width="16" height="18" fill="#ffffff" />
          <rect x="84" y="36" width="16" height="12" fill="#ffffff" />
          <rect x="28" y="14" width="12" height="10" fill="#ef4444" />
          <rect x="58" y="16" width="12" height="10" fill="#ef4444" />
          <rect x="86" y="13" width="12" height="10" fill="#ef4444" />
          <rect x="18" y="64" width="84" height="14" fill="#ff4d6d" />
        </>
      ) : (
        <>
          {/* Ore Specks */}
          <rect x="22" y="34" width="16" height="14" fill={ore.speck} />
          <rect x="74" y="30" width="18" height="14" fill={ore.speck} />
          <rect x="44" y="56" width="22" height="16" fill={ore.speck} />
          <rect x="20" y="78" width="18" height="14" fill={ore.speck} />
          <rect x="78" y="74" width="16" height="18" fill={ore.speck} />
        </>
      )}

      {/* Crack Stages */}
      {dmgRatio > 0.22 && (
        <path d="M56 18 L52 38 L66 48 L58 66" fill="none" stroke="#18181b" strokeWidth="4" />
      )}
      {dmgRatio > 0.5 && (
        <path d="M26 42 L44 54 L36 78 M88 38 L70 58 L86 84" fill="none" stroke="#18181b" strokeWidth="4" />
      )}
      {dmgRatio > 0.75 && (
        <path d="M18 88 L46 72 L76 92 L98 62" fill="none" stroke="#18181b" strokeWidth="4.5" />
      )}
    </svg>
  );
}

function CreeperSvg() {
  return (
    <svg viewBox="0 0 100 100" width="86" height="86" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" fill="#22c55e" stroke="#14532d" strokeWidth="5" />
      <rect x="18" y="18" width="14" height="14" fill="#4ade80" />
      <rect x="68" y="20" width="12" height="12" fill="#16a34a" />
      {/* Classic Creeper Face */}
      <rect x="24" y="28" width="18" height="18" fill="#111827" />
      <rect x="58" y="28" width="18" height="18" fill="#111827" />
      <rect x="42" y="46" width="16" height="16" fill="#111827" />
      <rect x="32" y="54" width="36" height="16" fill="#111827" />
      <rect x="32" y="70" width="12" height="10" fill="#111827" />
      <rect x="56" y="70" width="12" height="10" fill="#111827" />
    </svg>
  );
}

export function MinecraftArenaGame({ onAwardCoins, onBurst, onCelebrate, showToast }) {
  const [oreIdx, setOreIdx] = useState(0);
  const [blockHp, setBlockHp] = useState(MC_ORES[0].hp);
  const [oresBag, setOresBag] = useState(0);
  const [xp, setXp] = useState(0);
  const [blocksMined, setBlocksMined] = useState(0);
  const [pickLevel, setPickLevel] = useState(0);
  const [hasSword, setHasSword] = useState(false);
  const [swinging, setSwinging] = useState(false);
  const [arenaShake, setArenaShake] = useState(false);
  const [floatingHit, setFloatingHit] = useState(null);

  // Creeper Threat State
  const [creeper, setCreeper] = useState(null); // { hp, maxHp, fuseMs }
  const startedMiningRef = useRef(false);
  const creeperRef = useRef(null);
  creeperRef.current = creeper;

  const activeOre = MC_ORES[oreIdx];
  const activePick = PICKAXES[pickLevel];

  // Spawn Creepers periodically after player starts mining
  useEffect(() => {
    const timer = setInterval(() => {
      if (!startedMiningRef.current || creeperRef.current) return;
      soundFx.creeperHiss();
      setCreeper({ hp: 3, maxHp: 3, fuseMs: 4500 });
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  // Tick Creeper Fuse
  useEffect(() => {
    if (!creeper) return;
    const tick = setInterval(() => {
      setCreeper((prev) => {
        if (!prev) return null;
        if (prev.fuseMs <= 100) {
          soundFx.explode();
          setArenaShake(true);
          setTimeout(() => setArenaShake(false), 320);
          showToast("💥 BOOM! Creeper exploded! Tap Creepers quickly to bonk them!");
          return null;
        }
        return { ...prev, fuseMs: prev.fuseMs - 100 };
      });
    }, 100);
    return () => clearInterval(tick);
  }, [Boolean(creeper), showToast]);

  const chooseNextOreIndex = (nextMinedCount, currentPickLevel) => {
    if (nextMinedCount % 6 === 0) return MC_ORES.length - 1; // Cake Block every 6 breaks!
    const maxUnlocked = currentPickLevel === 0 ? 2 : currentPickLevel === 1 ? 4 : 5;
    return Math.min(maxUnlocked, Math.floor(Math.random() * (maxUnlocked + 1)));
  };

  const handleMineTap = (e) => {
    soundFx.unlock();
    startedMiningRef.current = true;
    setSwinging(true);
    setTimeout(() => setSwinging(false), 120);

    const dmg = activePick.power;
    const nextHp = blockHp - dmg;
    const rect = e.currentTarget.getBoundingClientRect();

    if (nextHp <= 0) {
      soundFx.blockBreak();
      const nextCount = blocksMined + 1;
      setBlocksMined(nextCount);
      setOresBag((prev) => prev + (activeOre.id === "cake" ? 4 : 2));
      setXp((prev) => prev + activeOre.xp);
      onAwardCoins(activeOre.coins);
      onBurst(rect.left + rect.width / 2, rect.top + 50, activeOre.id === "cake" ? 55 : 22);
      setFloatingHit({ id: Date.now(), text: `+${activeOre.coins}🪙 ${activeOre.name}!` });

      const nextIdx = chooseNextOreIndex(nextCount, pickLevel);
      setOreIdx(nextIdx);
      setBlockHp(MC_ORES[nextIdx].hp);
    } else {
      soundFx.mineTap();
      setBlockHp(nextHp);
      setFloatingHit({ id: Date.now(), text: `-${dmg} ⛏️` });
    }
  };

  const handleTapCreeper = (e) => {
    if (!creeper) return;
    soundFx.unlock();
    const dmg = hasSword ? 3 : 1;
    const nextHp = creeper.hp - dmg;
    const rect = e.currentTarget.getBoundingClientRect();

    if (nextHp <= 0) {
      soundFx.xpOrb();
      setCreeper(null);
      setOresBag((prev) => prev + 3);
      setXp((prev) => prev + 25);
      onAwardCoins(15);
      onBurst(rect.left + rect.width / 2, rect.top + 30, 32);
      showToast("⚔️ Creeper Bonked! +3 Ores & +15 Coins!");
    } else {
      soundFx.stomp();
      setCreeper((prev) => (prev ? { ...prev, hp: nextHp } : null));
    }
  };

  const handleUpgradePick = () => {
    const nextPick = PICKAXES[pickLevel + 1];
    if (!nextPick) return;
    if (oresBag < nextPick.cost) {
      soundFx.hurt();
      showToast(`Need ${nextPick.cost - oresBag} more Ores to craft ${nextPick.name}!`);
      return;
    }
    setOresBag((prev) => prev - nextPick.cost);
    setPickLevel((prev) => prev + 1);
    soundFx.craftSuccess();
    showToast(`⛏️ Crafted ${nextPick.name} (${nextPick.power}x Power)!`);
  };

  const handleCraftSword = () => {
    if (hasSword) return;
    if (oresBag < 12) {
      soundFx.hurt();
      showToast(`Need ${12 - oresBag} more Ores for Netherite Sword!`);
      return;
    }
    setOresBag((prev) => prev - 12);
    setHasSword(true);
    soundFx.craftSuccess();
    showToast("⚔️ Crafted Netherite Sword! 1-Tap Creeper KO!");
  };

  const handleCraftCakeTrophy = (e) => {
    if (oresBag < 20) {
      soundFx.hurt();
      showToast(`Need ${20 - oresBag} more Ores to craft Birthday Cake!`);
      return;
    }
    setOresBag((prev) => prev - 20);
    soundFx.fanfare();
    onAwardCoins(50);
    onCelebrate();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top, 60);
    showToast("🎂 Crafted Birthday Cake Trophy! +50 Coins!");
  };

  const nextPick = PICKAXES[pickLevel + 1];

  return (
    <div className="mc-arena-wrap">
      <div className={`mc-arena-stage ${arenaShake ? "shake-hit" : ""}`}>
        {/* Top Stats Strip */}
        <div className="mc-hud-strip">
          <div className="mc-pill">🪨 Ores: <strong>{oresBag}</strong></div>
          <div className="mc-pill">✨ XP: <strong>{xp}</strong></div>
          <div className="mc-pill">💥 Mined: <strong>{blocksMined}</strong></div>
        </div>

        {/* Creeper Alert Popup inside Arena */}
        {creeper && (
          <div className="creeper-encounter">
            <div className="creeper-info">
              <strong>⚠️ CREEPER SNEAKING UP!</strong>
              <span>Fuse: {(creeper.fuseMs / 1000).toFixed(1)}s • HP: {creeper.hp}/{creeper.maxHp}</span>
              <div className="fuse-track">
                <div className="fuse-fill" style={{ width: `${(creeper.fuseMs / 4500) * 100}%` }} />
              </div>
            </div>
            <button type="button" className="creeper-tap-btn" onClick={handleTapCreeper}>
              <CreeperSvg />
              <span>{hasSword ? "⚔️ 1-TAP KO!" : "👊 BONK!"}</span>
            </button>
          </div>
        )}

        {/* Active Mineable Block */}
        <div className="mc-mine-zone">
          <div className="mc-ore-title">
            {activeOre.name} ({blockHp}/{activeOre.hp} HP)
          </div>

          <button
            type="button"
            className={`mc-block-btn ${swinging ? "swinging" : ""}`}
            onClick={handleMineTap}
            aria-label={`Mine ${activeOre.name}`}
          >
            <OreBlockSvg ore={activeOre} hp={blockHp} maxHp={activeOre.hp} />
            <span className={`mc-pick-overlay ${swinging ? "hit" : ""}`} aria-hidden="true">
              {activePick.emoji}
            </span>
          </button>

          {floatingHit && (
            <div key={floatingHit.id} className="mc-hit-pop">
              {floatingHit.text}
            </div>
          )}

          <p className="mc-tap-prompt">👇 Tap the block fast to mine Ores &amp; Coins!</p>
        </div>

        {/* Ore Switcher */}
        <div className="mc-ore-bar">
          {MC_ORES.map((o, idx) => {
            const unlocked =
              idx <= (pickLevel === 0 ? 2 : pickLevel === 1 ? 4 : 6);
            return (
              <button
                key={o.id}
                type="button"
                disabled={!unlocked}
                className={`mc-ore-chip ${oreIdx === idx ? "active" : ""}`}
                onClick={() => {
                  soundFx.tap();
                  setOreIdx(idx);
                  setBlockHp(o.hp);
                }}
              >
                {unlocked ? o.name.split(" ")[0] : "🔒"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Crafting Table Panel */}
      <div className="mc-craft-panel">
        <h3>🛠️ Crafting Bench (Spend Ores)</h3>
        <div className="mc-craft-grid">
          <button
            type="button"
            className="btn-3d btn-blue btn-sm"
            disabled={!nextPick}
            onClick={handleUpgradePick}
          >
            {nextPick
              ? `${nextPick.emoji} ${nextPick.name} (${nextPick.cost} Ores)`
              : "✅ Max Diamond Pick!"}
          </button>

          <button
            type="button"
            className="btn-3d btn-purple btn-sm"
            disabled={hasSword}
            onClick={handleCraftSword}
          >
            {hasSword ? "✅ Netherite Sword Ready!" : "⚔️ Netherite Sword (12 Ores)"}
          </button>

          <button type="button" className="btn-3d btn-gold btn-sm mc-cake-craft" onClick={handleCraftCakeTrophy}>
            🎂 Craft Birthday Cake (+50🪙) • 20 Ores
          </button>
        </div>
      </div>
    </div>
  );
}
