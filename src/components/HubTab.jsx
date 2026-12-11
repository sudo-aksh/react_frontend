import { useState } from "react";
import { Compass, Gamepad2, Gift, ShoppingBag, Sparkles } from "lucide-react";
import { BAAREN_CHEERS } from "../data/gameData";
import { soundFx } from "../utils/soundFx";
import { BaarenCharacter, ShickaSprite } from "./BaarenCharacter";
import { TimeStatsCard } from "./TimeStatsCard";

export function HubTab({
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
  const [lineIdx, setLineIdx] = useState(0);
  const [emote, setEmote] = useState("idle");
  const [pinataHits, setPinataHits] = useState(0);
  const [pinataShake, setPinataShake] = useState(false);

  const triggerEmote = (nextEmote, reward = 0, customLine = null) => {
    setEmote(nextEmote);
    if (customLine) {
      setLineIdx((prev) => (prev + 1) % BAAREN_CHEERS.length);
    }
    setTimeout(() => setEmote("idle"), 550);
    if (reward > 0) {
      onAwardCoins(reward);
    }
  };

  const handleBaarenTap = (e) => {
    soundFx.jump();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + 60, 24);
    triggerEmote("jump", 5, true);
  };

  const handleShickaTap = (e) => {
    soundFx.coin();
    const rect = e.currentTarget.getBoundingClientRect();
    onBurst(rect.left + rect.width / 2, rect.top + 40, 20);
    onAwardCoins(5);
    showToast("✨ Shicka dropped +5 Birthday Coins!");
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
      showToast("🍯 SMASH! Birthday Honey Pot gave +40 Coins!");
    } else {
      soundFx.stomp();
      onBurst(rect.left + rect.width / 2, rect.top + 30, 14);
    }
  };

  return (
    <div className="tab-view hub-view">
      {/* Hero Banner Card */}
      <section className="village-stage-card">
        <div className="sky-decor" aria-hidden="true">
          <div className="voxel-cloud cloud-1" />
          <div className="voxel-cloud cloud-2" />
        </div>

        <div className="village-header">
          <span className="quest-pill">
            <Sparkles size={14} /> 誕生日おめでとう • HAPPY BIRTHDAY VIRAT!
          </span>
          <h2 className="village-title">BEAR VILLAGE HUB!!</h2>
          <p className="village-sub">
            From <strong>Your Big Bro</strong> — clear all 5 Anime Story Arcs, unleash Meteor Stomp in Coin Dash, and unlock your Legendary Vault!
          </p>
        </div>

        <div className="speech-bubble" role="status">
          "{BAAREN_CHEERS[lineIdx]}"
        </div>

        <div className="characters-wrap">
          <button type="button" className="shicka-btn" onClick={handleShickaTap} aria-label="Tap Shicka for bonus coins">
            <ShickaSprite size={74} />
          </button>

          <button type="button" className="baaren-btn" onClick={handleBaarenTap} aria-label="Tap Baaren to celebrate">
            <BaarenCharacter hatId={equippedHat} skinId={equippedSkin} size={172} emote={emote} />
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

      {/* Interactive Honey Pot Piñata */}
      <section className="pinata-card">
        <div className="pinata-info">
          <h3>🍯 Bonus Birthday Honey Pot</h3>
          <p>
            {pinataBroken
              ? "Smashed open! Enjoy your +40 bonus coins, Virat!"
              : `Tap to crack open Baaren's golden honey stash! (${pinataHits}/5 hits)`}
          </p>
        </div>
        <button
          type="button"
          className={`btn-3d ${pinataBroken ? "btn-green" : "btn-gold"} ${pinataShake ? "shake-hit" : ""}`}
          disabled={pinataBroken}
          onClick={handlePinataTap}
        >
          {pinataBroken ? "✅ Cracked (+40🪙)" : `🔨 Tap Honey Pot (${5 - pinataHits})`}
        </button>
      </section>

      {/* Mobile Quick Quest Launcher */}
      <section className="quick-nav-grid">
        <button type="button" className="quick-tile tile-green" onClick={() => onNavigate("worlds")}>
          <Compass size={26} />
          <div>
            <strong>Worlds Quest</strong>
            <span>{rescuedCount}/5 Rescued</span>
          </div>
        </button>

        <button type="button" className="quick-tile tile-blue" onClick={() => onNavigate("play")}>
          <Gamepad2 size={26} />
          <div>
            <strong>Coin Dash</strong>
            <span>3 Stages + Stomp!</span>
          </div>
        </button>

        <button type="button" className="quick-tile tile-orange" onClick={() => onNavigate("shop")}>
          <ShoppingBag size={26} />
          <div>
            <strong>Baaren Shop</strong>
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
