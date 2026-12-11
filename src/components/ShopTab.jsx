import { useState } from "react";
import { BEAR_HATS, BEAR_SKINS, BEN10_HATS, BEN10_SKINS, MC_HATS, MC_SKINS } from "../data/gameData";
import { BaarenCharacter } from "./BaarenCharacter";
import { Ben10Character } from "./Ben10Character";
import { MinecraftCharacter } from "./MinecraftCharacter";

export function ShopTab({
  theme,
  coins,
  unlockedHats,
  equippedHat,
  unlockedSkins,
  equippedSkin,
  onSelectHat,
  onSelectSkin
}) {
  const isMc = theme === "minecraft";
  const isBen10 = theme === "ben10";
  const hats = isBen10 ? BEN10_HATS : isMc ? MC_HATS : BEAR_HATS;
  const skins = isBen10 ? BEN10_SKINS : isMc ? MC_SKINS : BEAR_SKINS;

  const [subTab, setSubTab] = useState("hats");
  const currentHat = hats.find((h) => h.id === equippedHat) || hats[0];
  const currentSkin = skins.find((s) => s.id === equippedSkin) || skins[0];

  return (
    <div className="tab-view shop-view">
      {/* Live Sticky Preview */}
      <div className="shop-preview-card">
        <div className="shop-preview-bear">
          {isBen10 ? (
            <Ben10Character hatId={equippedHat} skinId={equippedSkin} size={126} emote="idle" />
          ) : isMc ? (
            <MinecraftCharacter hatId={equippedHat} skinId={equippedSkin} size={110} emote="idle" />
          ) : (
            <BaarenCharacter hatId={equippedHat} skinId={equippedSkin} size={112} emote="idle" />
          )}
        </div>
        <div className="shop-preview-info">
          <span className="section-tag">
            {isBen10 ? "⌚ OMNITRIX LAB" : isMc ? "⛏️ ARMORY SHOP" : "🎩 LIVE WARDROBE"}
          </span>
          <h3>{isBen10 ? "Virat's Omnitrix Hero" : isMc ? "Virat's Crafter" : "Virat's Baaren"}</h3>
          <p>
            <strong>{isBen10 ? "Omni-Gear:" : isMc ? "Helmet:" : "Hat:"}</strong> {currentHat.emoji} {currentHat.name}
          </p>
          <p>
            <strong>{isBen10 ? "Alien Form:" : isMc ? "Armor:" : "Style:"}</strong> {currentSkin.emoji} {currentSkin.name}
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
          {isBen10 ? "⌚ Gear" : isMc ? "👑 Helmets" : "👑 Hats"} ({unlockedHats.size}/{hats.length})
        </button>
        <button
          type="button"
          className={`switch-btn ${subTab === "skins" ? "active" : ""}`}
          onClick={() => setSubTab("skins")}
        >
          {isBen10 ? "🧬 Aliens" : isMc ? "🛡️ Armors" : "🧣 Styles"} ({unlockedSkins.size}/{skins.length})
        </button>
      </div>

      {subTab === "hats" ? (
        <div className="cosmetic-grid">
          {hats.map((hat) => {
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
          {skins.map((skin) => {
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
