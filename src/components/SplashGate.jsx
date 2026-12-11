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

      <div className="splash-card">
        <div className="quest-pill">
          <Sparkles size={15} /> BIRTHDAY EDITION • FOR VIRAT
        </div>
        <h1 className="splash-title">
          SUPER BEAR<br />
          <span className="highlight-name">BIRTHDAY QUEST!</span>
        </h1>
        <p className="splash-sub">
          A special mobile adventure made by <strong>Your Big Bro</strong>!
        </p>

        <div className="splash-stage">
          <div className="splash-shicka">
            <ShickaSprite size={70} />
          </div>
          <div className="splash-baaren">
            <BaarenCharacter hatId="party" skinId="classic" size={165} emote="idle" />
          </div>
        </div>

        <button type="button" className="btn-3d btn-gold btn-xl pulse-cta" onClick={onStart}>
          <Play size={22} fill="currentColor" /> TAP TO START ADVENTURE!
        </button>
        <p className="splash-note">🔊 Tap enables game sounds &amp; birthday music</p>
      </div>
    </div>
  );
}
