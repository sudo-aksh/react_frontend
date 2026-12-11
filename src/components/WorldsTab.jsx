import { useState } from "react";
import { WORLDS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";

export function WorldsTab({ rescuedWorlds, worldHits, onHitWorld, onBurst, onOpenGift }) {
  const [filter, setFilter] = useState("all");
  const [shakingId, setShakingId] = useState(null);

  const visibleWorlds = filter === "all" ? WORLDS : WORLDS.filter((w) => w.id === filter);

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
      soundFx.stomp();
      onBurst(rect.left + rect.width / 2, rect.top, 16);
    }
    onHitWorld(world);
  };

  return (
    <div className="tab-view worlds-view">
      <div className="view-intro">
        <span className="section-tag">⚔️ 5 ANIME STORY ARCS</span>
        <h2>Break Seals &amp; Rescue Bears!!</h2>
        <p>Tap each world's Purple-Honey seal to power up and unlock Virat's birthday wishes!</p>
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
        {WORLDS.map((w) => (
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
                  <span className="arc-badge">{world.arcTag}</span>
                  <h3>{world.name}</h3>
                  <span className="world-status">
                    {isRescued ? `✅ ${world.bearName} Saved! (+${world.reward}🪙)` : `🔒 ${remaining} left`}
                  </span>
                </div>
              </div>

              <p className="world-desc">{world.description}</p>

              {/* Progress Pips / Boss Bar */}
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
                  className={`btn-3d ${world.id === "hive" ? "btn-purple" : "btn-gold"} world-action-btn`}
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
          <h3>🏆 ALL 5 WORLDS SAVED!</h3>
          <p>You purified the entire kingdom, Virat! Big Bro's Grand Birthday Gift is waiting!</p>
          <button type="button" className="btn-3d btn-gold" onClick={onOpenGift}>
            🎁 Open Big Bro's Birthday Vault!
          </button>
        </div>
      )}
    </div>
  );
}
