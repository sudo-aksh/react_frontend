import { Play, Sparkles } from "lucide-react";
import { BaarenCharacter, ShickaSprite } from "./BaarenCharacter";
import { MinecraftBuddySprite, MinecraftCharacter } from "./MinecraftCharacter";
import { Ben10Character, OmnitrixBuddySprite, OmnitrixWatchLogo } from "./Ben10Character";
import { VIRAT_AVATAR } from "../data/viratPhotos";
import { soundFx } from "../utils/soundFx";

export function SplashGate({ theme, onSelectTheme, onStart }) {
  const isMc = theme === "minecraft";
  const isBen10 = theme === "ben10";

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
          {isBen10 ? (
            <>
              BEN 10 OMNITRIX<br />
              <span className="highlight-name">HERO TIME QUEST!</span>
            </>
          ) : isMc ? (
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
          <div className="splash-avatar-ring">
            <img src={VIRAT_AVATAR} alt="Birthday Hero Virat" />
            <div className="splash-watch-crest" title="Ben 10 Omnitrix">
              <OmnitrixWatchLogo size={38} />
            </div>
          </div>
          <span className="splash-hero-tag">PLAYER 1 • VIRAT</span>
        </div>

        {/* Main Landing Page Theme Selector */}
        <div className="theme-picker-label">Choose Your Adventure Theme:</div>
        <div className="theme-picker theme-picker-3" role="radiogroup" aria-label="Select App Theme">
          <button
            type="button"
            role="radio"
            aria-checked={theme === "bear"}
            className={`theme-option-btn opt-bear ${theme === "bear" ? "selected" : ""}`}
            onClick={() => {
              soundFx.unlock();
              soundFx.coin();
              onSelectTheme("bear");
            }}
          >
            <span className="opt-emoji" aria-hidden="true">🐻</span>
            <strong>Super Bear</strong>
            <small>Coin Dash</small>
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
            <small>Runner Dash</small>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={isBen10}
            className={`theme-option-btn opt-ben10 ${isBen10 ? "selected" : ""}`}
            onClick={() => {
              soundFx.unlock();
              soundFx.omniTransform();
              onSelectTheme("ben10");
            }}
          >
            <span className="opt-emoji opt-watch" aria-hidden="true">
              <OmnitrixWatchLogo size={32} />
            </span>
            <strong>Ben 10</strong>
            <small>Alien Morph</small>
          </button>
        </div>

        <div className="splash-stage">
          <div className="splash-shicka">
            {isBen10 ? (
              <OmnitrixBuddySprite size={68} />
            ) : isMc ? (
              <MinecraftBuddySprite size={68} />
            ) : (
              <ShickaSprite size={68} />
            )}
          </div>
          <div className="splash-baaren">
            {isBen10 ? (
              <Ben10Character hatId="proto" skinId="ben" size={150} emote="idle" />
            ) : isMc ? (
              <MinecraftCharacter hatId="diamond" skinId="steve" size={150} emote="idle" />
            ) : (
              <BaarenCharacter hatId="party" skinId="classic" size={155} emote="idle" />
            )}
          </div>
        </div>

        <button
          type="button"
          className={`btn-3d ${isBen10 || isMc ? "btn-green" : "btn-gold"} btn-xl pulse-cta`}
          onClick={onStart}
        >
          <Play size={22} fill="currentColor" /> START{" "}
          {isBen10 ? "BEN 10" : isMc ? "MINECRAFT" : "SUPER BEAR"} MODE!
        </button>
        <p className="splash-note">🎮 All 4 games are playable inside — switch themes anytime!</p>
      </div>
    </div>
  );
}
