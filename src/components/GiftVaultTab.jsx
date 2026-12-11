import { useState } from "react";
import { Music, Sparkles } from "lucide-react";
import { soundFx } from "../utils/soundFx";
import { PhotoMemoriesCard } from "./PhotoMemoriesCard";
import { TimeStatsCard } from "./TimeStatsCard";

export function GiftVaultTab({ theme, rescuedCount, chestOpened, onOpenChest, onBurst, onFireworks, showToast }) {
  const isMc = theme === "minecraft";
  const isBen10 = theme === "ben10";
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const allBlown = candlesLit.every((c) => !c);

  const handleBlowCandle = (idx, e) => {
    if (!candlesLit[idx]) return;
    const next = candlesLit.map((c, i) => (i === idx ? false : c));
    setCandlesLit(next);
    soundFx.candleBlow();

    const rect = e.currentTarget.getBoundingClientRect();
    if (next.every((c) => !c)) {
      soundFx.happyBirthday();
      onFireworks(rect.left + rect.width / 2, rect.top);
      showToast("🎂 WISH MADE! Happy 13th Birthday, Virat!");
    }
  };

  const relightCandles = () => {
    soundFx.tap();
    setCandlesLit([true, true, true, true, true]);
  };

  return (
    <div className="tab-view gift-view">
      <div className="chest-card">
        <div className="chest-progress-pill">
          Quest Progress: {rescuedCount} / 5 {isBen10 ? "Missions" : isMc ? "Biomes" : "Worlds"} Cleared
        </div>
        <h2>🎁 Big Bro's Birthday Vault</h2>
        <p className="chest-subtitle">
          {rescuedCount === 5
            ? "You cleared every world, Virat! Here is your grand 13th Birthday celebration!"
            : "Open your birthday chest anytime—or clear all 5 worlds for full hero bragging rights!"}
        </p>

        {!chestOpened ? (
          <button type="button" className="chest-visual-btn" onClick={onOpenChest}>
            <span className="chest-icon" aria-hidden="true">
              🧰
            </span>
            <span className="btn-3d btn-gold">✨ Unlock Birthday Surprise!</span>
          </button>
        ) : (
          <div className="vault-unlocked">
            <div className="cake-widget">
              <div className="cake-title">
                {allBlown ? "🎉 Make a Level 13 Wish, Virat!" : "🕯️ Tap each candle to blow it out!"}
              </div>
              <div className="candles-row">
                {candlesLit.map((lit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`candle-btn ${lit ? "lit" : "blown"}`}
                    onClick={(e) => handleBlowCandle(idx, e)}
                    aria-label={`Birthday candle ${idx + 1} ${lit ? "lit" : "blown out"}`}
                  >
                    <span className="candle-flame">{lit ? "🔥" : "💨"}</span>
                    <span className="candle-stick" />
                  </button>
                ))}
              </div>
              <div className="voxel-cake-body" aria-hidden="true">
                <div className="cake-icing" />
                <div className="cake-sponge">HAPPY 13TH BDAY VIRAT!</div>
              </div>
              {allBlown && (
                <button type="button" className="btn-3d btn-blue btn-sm relight-btn" onClick={relightCandles}>
                  🔥 Relight Candles
                </button>
              )}
            </div>

            <div className="birthday-letter">
              <div className="letter-badge">🏆 LVL 13 UNLOCKED • 11/12/13 → 11/12/26</div>
              <h3>Dear Virat,</h3>
              <p>
                Happy <strong>13th Birthday</strong>, little bro! Since <strong>11/12/2013</strong>, you've filled every single day with curiosity, laughter, and adventure.
              </p>
              <p>
                Whether you're braving <strong>Super Bear Adventure</strong> worlds, mining Diamonds in <strong>Minecraft</strong>, or going Hero Time with the <strong>Ben 10 Omnitrix</strong>—remember I've always got your back! Keep dreaming huge and leveling up!
              </p>
              <p className="letter-sign">
                With lots of love &amp; high-fives,
                <br />
                <strong>— Your Big Bro 🐻⛏️⌚💛</strong>
              </p>

              <PhotoMemoriesCard compact onBurst={onBurst} showToast={showToast} />

              <TimeStatsCard compact />

              <div className="letter-actions">
                <button
                  type="button"
                  className="btn-3d btn-green"
                  onClick={() => {
                    soundFx.happyBirthday();
                    onFireworks();
                    showToast("🎵 Happy 13th Birthday, Virat!");
                  }}
                >
                  <Music size={18} /> Play Birthday Tune
                </button>
                <button
                  type="button"
                  className="btn-3d btn-purple"
                  onClick={() => {
                    soundFx.fanfare();
                    onFireworks();
                  }}
                >
                  <Sparkles size={18} /> Launch Fireworks!
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
