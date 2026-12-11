import { useState } from "react";
import { Music, Sparkles } from "lucide-react";
import { soundFx } from "../utils/soundFx";

export function GiftVaultTab({ rescuedCount, chestOpened, onOpenChest, onFireworks, showToast }) {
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
      showToast("🎂 WISH MADE! Happy Birthday, Virat!");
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
          EPISODE FINALE • {rescuedCount} / 5 ARCS CLEARED
        </div>
        <h2>🎁 Big Bro's Legendary Vault!!</h2>
        <p className="chest-subtitle">
          {rescuedCount === 5
            ? "SS-RANK HERO VIRAT! All 5 Anime Arcs cleared—claim your Birthday Finale!!"
            : "Open Big Bro's Birthday Vault anytime—or clear all 5 Story Arcs for SS-Rank bragging rights!"}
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
            {/* Interactive 5-Candle Cake */}
            <div className="cake-widget">
              <div className="cake-title">
                {allBlown ? "🎉 Make a Birthday Wish, Virat!" : "🕯️ Tap each candle to blow it out!"}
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
                <div className="cake-sponge">HAPPY BIRTHDAY VIRAT!</div>
              </div>
              {allBlown && (
                <button type="button" className="btn-3d btn-blue btn-sm relight-btn" onClick={relightCandles}>
                  🔥 Relight Candles
                </button>
              )}
            </div>

            {/* Big Bro's Letter */}
            <div className="birthday-letter">
              <div className="letter-badge">🏆 ACHIEVEMENT UNLOCKED: BEST LITTLE BRO!</div>
              <h3>Dear Virat,</h3>
              <p>
                Happy Birthday, little bro! Just like <strong>Baaren</strong> braving Turtletown, Snow Valley, Beemothep Desert, and the Giant House, you bring nonstop energy, curiosity, and smiles everywhere you go.
              </p>
              <p>
                No matter how big the challenges get, remember I've always got your back—just like Shicka flying right beside you. Keep dreaming huge, playing hard, and having the most epic year ahead!
              </p>
              <p className="letter-sign">
                With tons of love &amp; high-fives,
                <br />
                <strong>— Your Big Bro 🐻💛</strong>
              </p>

              <div className="letter-actions">
                <button
                  type="button"
                  className="btn-3d btn-green"
                  onClick={() => {
                    soundFx.happyBirthday();
                    onFireworks();
                    showToast("🎵 Happy Birthday, Virat!");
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
