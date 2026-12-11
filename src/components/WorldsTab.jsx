import { useState } from "react";
import { BEAR_WORLDS, BEN10_WORLDS, MC_WORLDS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

export function WorldsTab({ theme, rescuedWorlds, worldHits, onHitWorld, onBurst, onOpenGift }) {
  const isMc = theme === "minecraft";
  const isBen10 = theme === "ben10";
  const worlds = isBen10 ? BEN10_WORLDS : isMc ? MC_WORLDS : BEAR_WORLDS;

  const [filter, setFilter] = useState("all");
  const [shakingId, setShakingId] = useState(null);

  const visibleWorlds = filter === "all" ? worlds : worlds.filter((w) => w.id === filter);

  const handleTapWorld = (world, e) => {
    if (rescuedWorlds.has(world.id)) return;
    const currentHits = worldHits[world.id] || 0;
    const nextHits = currentHits + 1;

    setShakingId(world.id);
    setTimeout(() => setShakingId(null), 220);

    const rect = e.currentTarget.getBoundingClientRect();
    if (nextHits >= world.tapsNeeded) {
      soundFx.rescue();
      onBurst(rect.left + rect.width / 2, rect.top, 55);
    } else {
      if (isBen10) soundFx.omniBlast();
      else if (isMc) soundFx.mineTap();
      else soundFx.stomp();
      onBurst(rect.left + rect.width / 2, rect.top, 16);
    }
    onHitWorld(world);
  };

  return (
    <div className="tab-view worlds-view">
      <div className="view-intro">
        <span className="section-tag">
          {isBen10 ? "⌚ 5 OMNITRIX MISSIONS" : isMc ? "⛏️ 5 MINECRAFT BIOMES" : "🌍 ALL 5 ICONIC WORLDS"}
        </span>
        <h2>
          {isBen10
            ? "Smash Drones & Unlock Aliens"
            : isMc
            ? "Mine Seals & Free the End"
            : "Rescue Bears & Unlock Wishes"}
        </h2>
        <p>
          {isBen10
            ? "Tap each mission target to power up the Omnitrix and unlock birthday wishes from Virat's alien heroes!"
            : isMc
            ? "Tap each biome's blocks to unlock birthday wishes from your Minecraft buddies!"
            : "Tap each world's obstacle to break the Purple Honey seal and rescue Virat's bear friends!"}
        </p>
      </div>

      {/* Horizontal Swipe Filter Chips */}
      <div className="world-chips" role="tablist" aria-label="Filter worlds">
        <button
          type="button"
          className={`chip-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => {
            soundFx.tap();
            setFilter("all");
          }}
        >
          All ({rescuedWorlds.size}/5)
        </button>
        {worlds.map((w) => (
          <button
            key={w.id}
            type="button"
            className={`chip-btn ${filter === w.id ? "active" : ""} ${rescuedWorlds.has(w.id) ? "done" : ""}`}
            onClick={() => {
              soundFx.tap();
              setFilter(w.id);
            }}
          >
            {w.emoji} {w.shortName}
          </button>
        ))}
      </div>

      <div className="worlds-list">
        {visibleWorlds.map((world) => {
          const isRescued = rescuedWorlds.has(world.id);
          const hits = worldHits[world.id] || 0;
          const remaining = Math.max(0, world.tapsNeeded - hits);
          const progressPct = isRescued ? 100 : (hits / world.tapsNeeded) * 100;

          return (
            <article
              key={world.id}
              className={`world-card theme-${world.theme} ${isRescued ? "rescued" : ""} ${
                shakingId === world.id ? "shake-hit" : ""
              }`}
            >
              <div className="world-banner">
                <span className="world-icon" aria-hidden="true">
                  {world.emoji}
                </span>
                <div className="world-title-col">
                  <span className="arc-badge">{world.tag}</span>
                  <h3>{world.name}</h3>
                  <span className="world-status">
                    {isRescued ? `✅ ${world.bearName} Cleared! (+${world.reward}🪙)` : `🔒 ${remaining} left`}
                  </span>
                </div>
              </div>

              <p className="world-desc">{world.description}</p>

              <div className="world-progress-row" aria-label={`Progress ${hits} of ${world.tapsNeeded}`}>
                <div className="world-bar-track">
                  <div className="world-bar-fill" style={{ width: `${progressPct}%` }} />
                </div>
                <div className="pips-row">
                  {Array.from({ length: world.tapsNeeded }).map((_, i) => (
                    <span key={i} className={`pip ${i < hits || isRescued ? "cleared" : ""}`}>
                      {i < hits || isRescued ? "✨" : world.targetEmoji}
                    </span>
                  ))}
                </div>
              </div>

              {isRescued ? (
                <div className="world-wish">
                  <strong>
                    {world.bearEmoji} {world.bearName} says:
                  </strong>
                  <p>"{world.wish}"</p>
                </div>
              ) : (
                <button
                  type="button"
                  className={`btn-3d ${
                    world.id === "hive" || world.id === "vilgax" ? "btn-purple" : "btn-gold"
                  } world-action-btn`}
                  onClick={(e) => handleTapWorld(world, e)}
                >
                  {world.targetEmoji} {world.actionVerb} ({remaining} left)
                </button>
              )}
            </article>
          );
        })}
      </div>

      {rescuedWorlds.size === 5 && (
        <div className="all-clear-banner">
          <h3>🏆 ALL 5 {isBen10 ? "MISSIONS" : isMc ? "BIOMES" : "WORLDS"} CLEARED!</h3>
          <p>Level 13 Hero Virat saved the day! Big Bro's Birthday Vault is waiting!</p>
          <button type="button" className="btn-3d btn-gold" onClick={onOpenGift}>
            🎁 Open Big Bro's Birthday Vault!
          </button>
        </div>
      )}
    </div>
  );
}
