import { Sparkles, Play } from "lucide-react";
import { BaarenCharacter, ShickaSprite } from "./BaarenCharacter";

export function SplashGate({ onStart }) {
  return (
    <div className="splash-screen">
      <div className="sky-decor" aria-hidden="true">
        <div className="voxel-cloud cloud-1" />
        <div className="voxel-cloud cloud-2" />
        <div className="floating-coin fc-1" />
        <div className="floating-coin fc-2" />
      </div>

      <div className="splash-card anime-panel">
        <div className="anime-speedlines" aria-hidden="true" />
        <div className="quest-pill">
          <Sparkles size={15} /> LVL 13 SPECIAL • DOB: 11/12/13
        </div>
        <h1 className="splash-title">
          SUPER BEAR<br />
          <span className="highlight-name">BIRTHDAY QUEST!!</span>
        </h1>
        <p className="splash-sub">
          Starring <strong>VIRAT (Level 13 Unlocked!)</strong> • By <strong>Your Big Bro</strong>
        </p>

        <div className="splash-stage">
          <div className="splash-shicka">
            <ShickaSprite size={74} />
          </div>
          <div className="splash-baaren">
            <BaarenCharacter hatId="party" skinId="classic" size={172} emote="idle" />
          </div>
        </div>

        <button type="button" className="btn-3d btn-gold btn-xl pulse-cta" onClick={onStart}>
          <Play size={22} fill="currentColor" /> START EPISODE!!
        </button>
        <p className="splash-note">🌸 Tap enables anime SFX &amp; birthday melody</p>
      </div>
    </div>
  );
}
