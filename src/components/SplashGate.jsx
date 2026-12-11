import { Play, Sparkles } from "lucide-react";
import { BaarenCharacter, ShickaSprite } from "./BaarenCharacter";
import { MinecraftBuddySprite, MinecraftCharacter } from "./MinecraftCharacter";
import { VIRAT_AVATAR } from "../data/viratPhotos";
import { soundFx } from "../utils/soundFx";

export function SplashGate({ theme, onSelectTheme, onStart }) {
  const isMc = theme === "minecraft";

  return (
    <div className={`splash-screen splash-${theme}`}>
      <div className="sky-decor" aria-hidden="true">
        <div className="voxel-cloud cloud-1" />
        <div className="voxel-cloud cloud-2" />
        <div className="floating-coin fc-1" />
        <div className="floating-coin fc-2" />
      </div>

      <div className="splash-card">
        <div className="quest-pill">
          <Sparkles size={15} /> LVL 13 BIRTHDAY • DOB: 11/12/13
        </div>

        <h1 className="splash-title">
          {isMc ? (
            <>
              MINECRAFT<br />
              <span className="highlight-name">BIRTHDAY CRAFT!</span>
            </>
          ) : (
            <>
              SUPER BEAR<br />
              <span className="highlight-name">BIRTHDAY QUEST!</span>
            </>
          )}
        </h1>

        <p className="splash-sub">
          For <strong>VIRAT (13 Today!)</strong> • From <strong>Your Big Bro</strong>
        </p>

        <div className="splash-hero-avatar">
          <img src={VIRAT_AVATAR} alt="Birthday Hero Virat" />
          <span className="splash-hero-tag">PLAYER 1 • VIRAT</span>
        </div>

        {/* Main Landing Page Theme Selector */}
        <div className="theme-picker-label">Choose Your Adventure Theme:</div>
        <div className="theme-picker" role="radiogroup" aria-label="Select App Theme">
          <button
            type="button"
            role="radio"
            aria-checked={!isMc}
            className={`theme-option-btn opt-bear ${!isMc ? "selected" : ""}`}
            onClick={() => {
              soundFx.unlock();
              soundFx.coin();
              onSelectTheme("bear");
            }}
          >
            <span className="opt-emoji" aria-hidden="true">🐻</span>
            <strong>Super Bear</strong>
            <small>Bear Village &amp; Coin Dash</small>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={isMc}
            className={`theme-option-btn opt-mc ${isMc ? "selected" : ""}`}
            onClick={() => {
              soundFx.unlock();
              soundFx.blockBreak();
              onSelectTheme("minecraft");
            }}
          >
            <span className="opt-emoji" aria-hidden="true">⛏️</span>
            <strong>Minecraft</strong>
            <small>Runner Dash &amp; Diamonds</small>
          </button>
        </div>

        <div className="splash-stage">
          <div className="splash-shicka">
            {isMc ? <MinecraftBuddySprite size={68} /> : <ShickaSprite size={68} />}
          </div>
          <div className="splash-baaren">
            {isMc ? (
              <MinecraftCharacter hatId="diamond" skinId="steve" size={150} emote="idle" />
            ) : (
              <BaarenCharacter hatId="party" skinId="classic" size={155} emote="idle" />
            )}
          </div>
        </div>

        <button
          type="button"
          className={`btn-3d ${isMc ? "btn-green" : "btn-gold"} btn-xl pulse-cta`}
          onClick={onStart}
        >
          <Play size={22} fill="currentColor" /> START {isMc ? "MINECRAFT" : "SUPER BEAR"} MODE!
        </button>
        <p className="splash-note">🎮 Both games are playable inside — switch themes anytime!</p>
      </div>
    </div>
  );
}
