import { useEffect, useState } from "react";
import { CoinDashGame } from "./CoinDashGame";
import { MinecraftArenaGame } from "./MinecraftArenaGame";
import { soundFx } from "../utils/soundFx";

export function PlayTab({
  theme,
  bearHat,
  bearSkin,
  onAwardCoins,
  onBurst,
  onCelebrate,
  showToast
}) {
  const [selectedGame, setSelectedGame] = useState(theme === "minecraft" ? "minecraft" : "bear");

  useEffect(() => {
    setSelectedGame(theme === "minecraft" ? "minecraft" : "bear");
  }, [theme]);

  return (
    <div className="tab-view play-view">
      <div className="view-intro compact">
        <span className="section-tag">🎮 2 PLAYABLE GAMES</span>
        <h2>Virat's Birthday Arcade</h2>
        <p>Switch between <strong>Super Bear Coin Dash</strong> and <strong>Minecraft Mine &amp; Craft</strong> anytime!</p>
      </div>

      {/* 2-Game Selector */}
      <div className="game-switcher" role="tablist" aria-label="Choose mini-game">
        <button
          type="button"
          className={`switch-btn ${selectedGame === "bear" ? "active" : ""}`}
          onClick={() => {
            soundFx.tap();
            setSelectedGame("bear");
          }}
        >
          🐻 Super Bear Dash
        </button>
        <button
          type="button"
          className={`switch-btn ${selectedGame === "minecraft" ? "active" : ""}`}
          onClick={() => {
            soundFx.tap();
            setSelectedGame("minecraft");
          }}
        >
          ⛏️ Minecraft Arena
        </button>
      </div>

      {selectedGame === "bear" ? (
        <CoinDashGame
          equippedHat={bearHat}
          equippedSkin={bearSkin}
          onAwardCoins={onAwardCoins}
          onCelebrate={onCelebrate}
          showToast={showToast}
        />
      ) : (
        <MinecraftArenaGame
          onAwardCoins={onAwardCoins}
          onBurst={onBurst}
          onCelebrate={onCelebrate}
          showToast={showToast}
        />
      )}
    </div>
  );
}
