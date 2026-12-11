import { useEffect, useState } from "react";
import { Ben10AlienGame } from "./Ben10AlienGame";
import { CoinDashGame } from "./CoinDashGame";
import { MinecraftRunnerGame } from "./MinecraftRunnerGame";
import { soundFx } from "../utils/soundFx";

export function PlayTab({
  theme,
  bearHat,
  bearSkin,
  mcHat,
  mcSkin,
  ben10Hat,
  ben10Skin,
  onAwardCoins,
  onCelebrate,
  showToast
}) {
  const [selectedGame, setSelectedGame] = useState(theme);

  useEffect(() => {
    setSelectedGame(theme);
  }, [theme]);

  return (
    <div className="tab-view play-view">
      <div className="view-intro compact">
        <span className="section-tag">🎮 3 PLAYABLE GAMES</span>
        <h2>Virat's Birthday Arcade</h2>
        <p>Switch between <strong>Super Bear Dash</strong>, <strong>Minecraft Runner</strong>, and <strong>Ben 10 Alien Blast</strong>!</p>
      </div>

      {/* 3-Game Selector */}
      <div className="game-switcher game-switcher-3" role="tablist" aria-label="Choose mini-game">
        <button
          type="button"
          className={`switch-btn ${selectedGame === "bear" ? "active" : ""}`}
          onClick={() => {
            soundFx.tap();
            setSelectedGame("bear");
          }}
        >
          🐻 Bear Dash
        </button>
        <button
          type="button"
          className={`switch-btn ${selectedGame === "minecraft" ? "active" : ""}`}
          onClick={() => {
            soundFx.tap();
            setSelectedGame("minecraft");
          }}
        >
          ⛏️ MC Runner
        </button>
        <button
          type="button"
          className={`switch-btn ${selectedGame === "ben10" ? "active" : ""}`}
          onClick={() => {
            soundFx.omniDial();
            setSelectedGame("ben10");
          }}
        >
          ⌚ Ben 10 Blast
        </button>
      </div>

      {selectedGame === "ben10" ? (
        <Ben10AlienGame
          equippedHat={ben10Hat}
          equippedSkin={ben10Skin}
          onAwardCoins={onAwardCoins}
          onCelebrate={onCelebrate}
          showToast={showToast}
        />
      ) : selectedGame === "bear" ? (
        <CoinDashGame
          equippedHat={bearHat}
          equippedSkin={bearSkin}
          onAwardCoins={onAwardCoins}
          onCelebrate={onCelebrate}
          showToast={showToast}
        />
      ) : (
        <MinecraftRunnerGame
          equippedHat={mcHat}
          equippedSkin={mcSkin}
          onAwardCoins={onAwardCoins}
          onCelebrate={onCelebrate}
          showToast={showToast}
        />
      )}
    </div>
  );
}
