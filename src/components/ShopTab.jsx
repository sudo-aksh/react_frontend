import { useState } from "react";
import { HATS, SKINS } from "../data/gameData";
import { BaarenCharacter } from "./BaarenCharacter";

export function ShopTab({
  coins,
  unlockedHats,
  equippedHat,
  unlockedSkins,
  equippedSkin,
  onSelectHat,
  onSelectSkin
}) {
  const [subTab, setSubTab] = useState("hats");
  const currentHat = HATS.find((h) => h.id === equippedHat) || HATS[0];
  const currentSkin = SKINS.find((s) => s.id === equippedSkin) || SKINS[0];

  return (
    <div className="tab-view shop-view">
      {/* Live Sticky Bear Preview for Mobile */}
      <div className="shop-preview-card">
        <div className="shop-preview-bear">
          <BaarenCharacter hatId={equippedHat} skinId={equippedSkin} size={112} emote="idle" />
        </div>
        <div className="shop-preview-info">
          <span className="section-tag">🎩 LIVE WARDROBE</span>
          <h3>Virat's Baaren</h3>
          <p>
            <strong>Hat:</strong> {currentHat.emoji} {currentHat.name}
          </p>
          <p>
            <strong>Style:</strong> {currentSkin.emoji} {currentSkin.name}
          </p>
          <div className="preview-coins">🪙 {coins} Coins available</div>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="shop-switch">
        <button
          type="button"
          className={`switch-btn ${subTab === "hats" ? "active" : ""}`}
          onClick={() => setSubTab("hats")}
        >
          👑 Hats ({unlockedHats.size}/{HATS.length})
        </button>
        <button
          type="button"
          className={`switch-btn ${subTab === "skins" ? "active" : ""}`}
          onClick={() => setSubTab("skins")}
        >
          🧣 Styles ({unlockedSkins.size}/{SKINS.length})
        </button>
      </div>

      {subTab === "hats" ? (
        <div className="cosmetic-grid">
          {HATS.map((hat) => {
            const unlocked = unlockedHats.has(hat.id);
            const equipped = equippedHat === hat.id;
            return (
              <button
                key={hat.id}
                type="button"
                className={`cosmetic-item ${equipped ? "equipped" : ""}`}
                onClick={(e) => onSelectHat(hat, e)}
              >
                <span className="cosmetic-emoji">{hat.emoji}</span>
                <span className="cosmetic-name">{hat.name}</span>
                <span className="cosmetic-price">
                  {equipped ? "✅ Equipped" : unlocked ? "Equip" : `🪙 ${hat.price}`}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="cosmetic-grid">
          {SKINS.map((skin) => {
            const unlocked = unlockedSkins.has(skin.id);
            const equipped = equippedSkin === skin.id;
            return (
              <button
                key={skin.id}
                type="button"
                className={`cosmetic-item ${equipped ? "equipped" : ""}`}
                onClick={(e) => onSelectSkin(skin, e)}
              >
                <span className="cosmetic-emoji">{skin.emoji}</span>
                <span className="cosmetic-name">{skin.name}</span>
                <span className="cosmetic-price">
                  {equipped ? "✅ Equipped" : unlocked ? "Equip" : `🪙 ${skin.price}`}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
