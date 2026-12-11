import { useEffect, useState } from "react";
import { Ben10AlienGame } from "./Ben10AlienGame";
import { Ben10TransformGame } from "./Ben10TransformGame";
import { CoinDashGame } from "./CoinDashGame";
import { MinecraftRunnerGame } from "./MinecraftRunnerGame";
import { soundFx } from "../utils/soundFx";

function defaultGameForTheme(theme) {
  if (theme === "ben10") return "ben10_morph";
  if (theme === "minecraft") return "minecraft";
  return "bear";
}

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
  const [selectedGame, setSelectedGame] = useState(() => defaultGameForTheme(theme));

  useEffect(() => {
    setSelectedGame(defaultGameForTheme(theme));
  }, [theme]);

  return (
    <div className="tab-view play-view">
      <div className="view-intro compact">
        <span className="section-tag">🎮 4 PLAYABLE GAMES</span>
        <h2>Virat's Birthday Arcade</h2>
        <p>
          Try <strong>Ben 10 Alien Morph</strong>, <strong>Ben 10 Alien Blast</strong>,{" "}
          <strong>Super Bear Dash</strong> &amp; <strong>Minecraft Runner</strong>!
        </p>
      </div>

      {/* 4-Game Selector */}
      <div className="game-switcher game-switcher-4" role="tablist" aria-label="Choose mini-game">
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
          className={`switch-btn ${selectedGame === "ben10_morph" ? "active" : ""}`}
          onClick={() => {
            soundFx.omniDial();
            setSelectedGame("ben10_morph");
          }}
        >
          ⌚ Alien Morph
        </button>
        <button
          type="button"
          className={`switch-btn ${selectedGame === "ben10" ? "active" : ""}`}
          onClick={() => {
            soundFx.omniBlast();
            setSelectedGame("ben10");
          }}
        >
          💥 Alien Blast
        </button>
      </div>

      {selectedGame === "ben10_morph" ? (
        <Ben10TransformGame
          equippedHat={ben10Hat}
          onAwardCoins={onAwardCoins}
          onCelebrate={onCelebrate}
          showToast={showToast}
        />
      ) : selectedGame === "ben10" ? (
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
