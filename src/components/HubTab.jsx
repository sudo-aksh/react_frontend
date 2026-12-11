import { useState } from "react";
import { Compass, Gamepad2, Gift, ShoppingBag, Sparkles } from "lucide-react";
import { BEAR_CHEERS, MC_CHEERS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";
import { BaarenCharacter, ShickaSprite } from "./BaarenCharacter";
import { MinecraftBuddySprite, MinecraftCharacter } from "./MinecraftCharacter";
import { PhotoMemoriesCard } from "./PhotoMemoriesCard";
import { TimeStatsCard } from "./TimeStatsCard";

export function HubTab({
  theme,
  coins,
  rescuedCount,
  equippedHat,
  equippedSkin,
  pinataBroken,
  onBreakPinata,
  onAwardCoins,
  onBurst,
  onNavigate,
  showToast
}) {
  const isMc = theme === "minecraft";
  const cheers = isMc ? MC_CHEERS : BEAR_CHEERS;

  const [lineIdx, setLineIdx] = useState(0);
  const [emote, setEmote] = useState("idle");
  const [pinataHits, setPinataHits] = useState(0);
  const [pinataShake, setPinataShake] = useState(false);

  const triggerEmote = (nextEmote, reward = 0, nextLine = false) => {
    setEmote(nextEmote);
    if (nextLine) {
      setLineIdx((prev) => (prev + 1) % cheers.length);
    }
    setTimeout(() => setEmote("idle"), 550);
    if (reward > 0) onAwardCoins(reward);
  };

  const handleHeroTap = (e) => {
    soundFx.jump();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + 60, 24);
    triggerEmote("jump", 5, true);
  };

  const handleBuddyTap = (e) => {
    if (isMc) soundFx.xpOrb();
    else soundFx.coin();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + 40, 20);
    onAwardCoins(5);
    showToast(isMc ? "🐝 Pixel Bee dropped +5 Emeralds!" : "✨ Shicka dropped +5 Coins!");
  };

  const handlePinataTap = (e) => {
    if (pinataBroken) return;
    const next = pinataHits + 1;
    setPinataHits(next);
    setPinataShake(true);
    setTimeout(() => setPinataShake(false), 240);

    const rect = e.currentTarget.getBoundingClientRect();
    if (next >= 5) {
      soundFx.rescue();
      onBurst(rect.left + rect.width / 2, rect.top + 30, 75);
      onBreakPinata(40);
      showToast(isMc ? "🟨 Lucky Block Cracked! +40 Coins!" : "🍯 Honey Pot Cracked! +40 Coins!");
    } else {
      if (isMc) soundFx.mineTap();
      else soundFx.stomp();
      onBurst(rect.left + rect.width / 2, rect.top + 30, 14);
    }
  };

  return (
    <div className="tab-view hub-view">
      {/* Main Stage Card */}
      <section className="village-stage-card">
        <div className="sky-decor" aria-hidden="true">
          <div className="voxel-cloud cloud-1" />
          <div className="voxel-cloud cloud-2" />
        </div>

        <div className="village-header">
          <span className="quest-pill">
            <Sparkles size={14} /> HAPPY 13TH BIRTHDAY, VIRAT!
          </span>
          <h2 className="village-title">
            {isMc ? "Minecraft Birthday Spawn" : "Bear Village Birthday Hub"}
          </h2>
          <p className="village-sub">
            From <strong>Your Big Bro</strong> — explore all 5 {isMc ? "biomes" : "worlds"}, play <strong>both games</strong>, and unlock your Birthday Vault!
          </p>
        </div>

        <div className="speech-bubble" role="status">
          "{cheers[lineIdx % cheers.length]}"
        </div>

        <div className="characters-wrap">
          <button type="button" className="shicka-btn" onClick={handleBuddyTap} aria-label="Tap companion for bonus coins">
            {isMc ? <MinecraftBuddySprite size={74} /> : <ShickaSprite size={74} />}
          </button>

          <button type="button" className="baaren-btn" onClick={handleHeroTap} aria-label="Tap hero to jump">
            {isMc ? (
              <MinecraftCharacter hatId={equippedHat} skinId={equippedSkin} size={166} emote={emote} />
            ) : (
              <BaarenCharacter hatId={equippedHat} skinId={equippedSkin} size={172} emote={emote} />
            )}
          </button>
        </div>

        <div className="voxel-pedestal" aria-hidden="true">
          <div className="pedestal-grass" />
          <div className="pedestal-dirt" />
        </div>

        <div className="emote-row">
          <button
            type="button"
            className="btn-3d btn-green btn-sm"
            onClick={(e) => {
              soundFx.jump();
              const rect = e.currentTarget.getBoundingClientRect();
              onBurst(rect.left + rect.width / 2, rect.top, 14);
              triggerEmote("jump", 0);
            }}
          >
            🦘 Jump
          </button>
          <button
            type="button"
            className="btn-3d btn-blue btn-sm"
            onClick={() => {
              soundFx.doubleJump();
              triggerEmote("spin", 0);
            }}
          >
            🌀 Spin
          </button>
          <button
            type="button"
            className="btn-3d btn-gold btn-sm"
            onClick={(e) => {
              soundFx.coin();
              const rect = e.currentTarget.getBoundingClientRect();
              onBurst(rect.left + rect.width / 2, rect.top, 18);
              triggerEmote("cheer", 5, true);
            }}
          >
            🎉 Cheer +5🪙
          </button>
        </div>
      </section>

      {/* Live DOB 11/12/2013 Time Chronicle */}
      <TimeStatsCard />

      {/* Virat's Cropped Birthday Photo Memories */}
      <PhotoMemoriesCard onBurst={onBurst} showToast={showToast} />

      {/* Interactive Honey Pot / Lucky Block */}
      <section className="pinata-card">
        <div className="pinata-info">
          <h3>{isMc ? "🟨 Birthday Lucky Block" : "🍯 Bonus Birthday Honey Pot"}</h3>
          <p>
            {pinataBroken
              ? "Smashed open! Enjoy your +40 bonus coins, Virat!"
              : isMc
              ? `Tap to break the Golden Lucky Block! (${pinataHits}/5 hits)`
              : `Tap to crack open Baaren's golden honey stash! (${pinataHits}/5 hits)`}
          </p>
        </div>
        <button
          type="button"
          className={`btn-3d ${pinataBroken ? "btn-green" : "btn-gold"} ${pinataShake ? "shake-hit" : ""}`}
          disabled={pinataBroken}
          onClick={handlePinataTap}
        >
          {pinataBroken
            ? "✅ Cracked (+40🪙)"
            : isMc
            ? `⛏️ Mine Lucky Block (${5 - pinataHits})`
            : `🔨 Tap Honey Pot (${5 - pinataHits})`}
        </button>
      </section>

      {/* Mobile Quick Quest Launcher */}
      <section className="quick-nav-grid">
        <button type="button" className="quick-tile tile-green" onClick={() => onNavigate("worlds")}>
          <Compass size={26} />
          <div>
            <strong>{isMc ? "5 Biomes" : "Worlds Quest"}</strong>
            <span>{rescuedCount}/5 Cleared</span>
          </div>
        </button>

        <button type="button" className="quick-tile tile-blue" onClick={() => onNavigate("play")}>
          <Gamepad2 size={26} />
          <div>
            <strong>2 Games</strong>
            <span>Bear &amp; Minecraft!</span>
          </div>
        </button>

        <button type="button" className="quick-tile tile-orange" onClick={() => onNavigate("shop")}>
          <ShoppingBag size={26} />
          <div>
            <strong>{isMc ? "Armor Shop" : "Wardrobe"}</strong>
            <span>🪙 {coins} Coins</span>
          </div>
        </button>

        <button type="button" className="quick-tile tile-purple" onClick={() => onNavigate("gift")}>
          <Gift size={26} />
          <div>
            <strong>Big Bro's Gift</strong>
            <span>{rescuedCount === 5 ? "Ready!" : "Open Anytime"}</span>
          </div>
        </button>
      </section>
    </div>
  );
}
