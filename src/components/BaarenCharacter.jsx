import { BEAR_SKINS } from "../data/gameData";

function HatSvg({ hatId }) {
  switch (hatId) {
    case "crown":
      return (
        <g>
          <polygon
            points="68,62 68,25 90,44 110,16 130,44 152,25 152,62"
            fill="#ffca3a"
            stroke="#7c4d00"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="46" r="6" fill="#ff595e" />
          <circle cx="84" cy="49" r="4.5" fill="#3a86ff" />
          <circle cx="136" cy="49" r="4.5" fill="#52b788" />
        </g>
      );
    case "explorer":
      return (
        <g>
          <path d="M62 60 C64 25, 156 25, 158 60 Z" fill="#3a86ff" stroke="#14366e" strokeWidth="4" />
          <rect x="54" y="53" width="122" height="14" rx="7" fill="#1d4ed8" stroke="#14366e" strokeWidth="3.5" />
          <circle cx="110" cy="40" r="8" fill="#ffca3a" />
        </g>
      );
    case "wizard":
      return (
        <g>
          <ellipse cx="110" cy="60" rx="56" ry="11" fill="#7209b7" stroke="#3c096c" strokeWidth="4" />
          <polygon
            points="110,4 74,58 146,58"
            fill="#9d4edd"
            stroke="#3c096c"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <text x="100" y="45" fontSize="20" fill="#ffca3a">★</text>
        </g>
      );
    case "viking":
      return (
        <g>
          <path d="M64 60 C64 24, 156 24, 156 60 Z" fill="#adb5bd" stroke="#343a40" strokeWidth="4" />
          <path d="M66 44 C40 34, 42 14, 58 18 C54 28, 60 34, 70 36 Z" fill="#fff8e7" stroke="#6c584c" strokeWidth="3" />
          <path d="M154 44 C180 34, 178 14, 162 18 C166 28, 160 34, 150 36 Z" fill="#fff8e7" stroke="#6c584c" strokeWidth="3" />
          <rect x="103" y="29" width="14" height="31" rx="4" fill="#ffca3a" stroke="#7c4d00" strokeWidth="2.5" />
        </g>
      );
    case "halo":
      return (
        <g>
          <ellipse cx="110" cy="24" rx="42" ry="11" fill="none" stroke="#ffd94a" strokeWidth="8" />
          <ellipse cx="110" cy="24" rx="42" ry="11" fill="none" stroke="#b57600" strokeWidth="2.5" />
        </g>
      );
    case "party":
    default:
      return (
        <g>
          <polygon
            points="110,8 78,60 142,60"
            fill="#ff595e"
            stroke="#6d1a24"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M89 44 L131 44" stroke="#ffca3a" strokeWidth="7" strokeLinecap="round" />
          <path d="M97 29 L123 29" stroke="#8ac926" strokeWidth="6" strokeLinecap="round" />
          <circle cx="110" cy="8" r="9" fill="#ffca3a" stroke="#6d1a24" strokeWidth="3" />
        </g>
      );
  }
}

export function BaarenCharacter({ hatId = "party", skinId = "classic", size = 190, emote = "idle" }) {
  const skin = BEAR_SKINS.find((s) => s.id === skinId) || BEAR_SKINS[0];
  const height = Math.round((size * 260) / 220);

  return (
    <svg
      className={`baaren-svg emote-${emote}`}
      viewBox="0 0 220 260"
      width={size}
      height={height}
      aria-hidden="true"
    >
      <ellipse cx="110" cy="242" rx="64" ry="12" fill="rgba(0, 0, 0, 0.2)" />

      {/* Ears */}
      <rect x="44" y="48" width="32" height="32" rx="8" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <rect x="52" y="56" width="16" height="16" rx="4" fill={skin.belly} />
      <rect x="144" y="48" width="32" height="32" rx="8" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <rect x="152" y="56" width="16" height="16" rx="4" fill={skin.belly} />

      {/* Feet */}
      <rect x="64" y="206" width="36" height="28" rx="9" fill={skin.furDark} stroke="#2b1d14" strokeWidth="4" />
      <rect x="120" y="206" width="36" height="28" rx="9" fill={skin.furDark} stroke="#2b1d14" strokeWidth="4" />

      {/* Arms */}
      <rect x="32" y="142" width="30" height="54" rx="12" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <rect x="158" y="142" width="30" height="54" rx="12" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />

      {/* Torso & Belly */}
      <rect x="56" y="136" width="108" height="80" rx="20" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <rect x="76" y="152" width="68" height="54" rx="16" fill={skin.belly} />

      {/* Scarf */}
      <rect x="58" y="130" width="104" height="20" rx="8" fill={skin.scarf} stroke={skin.scarfBorder} strokeWidth="3.5" />
      <path
        d="M132 146 L154 176 L132 178 L120 150 Z"
        fill={skin.scarf}
        stroke={skin.scarfBorder}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Head */}
      <rect x="52" y="58" width="116" height="86" rx="22" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <rect x="78" y="96" width="64" height="40" rx="14" fill={skin.belly} stroke={skin.furDark} strokeWidth="2" />
      <rect x="98" y="102" width="24" height="14" rx="7" fill="#2c190d" />
      <ellipse cx="105" cy="106" rx="4" ry="2" fill="#6b4b38" />
      <path d="M98 122 Q110 133 122 122" fill="none" stroke="#2c190d" strokeWidth="4" strokeLinecap="round" />

      {/* Eyes */}
      <rect x="74" y="80" width="14" height="18" rx="6" fill="#1e120a" />
      <rect x="132" y="80" width="14" height="18" rx="6" fill="#1e120a" />
      <circle cx="79" cy="85" r="3.5" fill="#ffffff" />
      <circle cx="137" cy="85" r="3.5" fill="#ffffff" />

      {/* Cheeks */}
      <circle cx="67" cy="106" r="7" fill="#ff758f" opacity="0.55" />
      <circle cx="153" cy="106" r="7" fill="#ff758f" opacity="0.55" />

      <HatSvg hatId={hatId} />
    </svg>
  );
}

export function ShickaSprite({ size = 82 }) {
  const height = Math.round((size * 120) / 110);
  return (
    <svg className="shicka-svg" viewBox="0 0 110 120" width={size} height={height} aria-hidden="true">
      <circle cx="55" cy="60" r="42" fill="rgba(255, 224, 102, 0.3)" />
      <path d="M22 50 C6 35, 10 72, 30 66 Z" fill="#fff7d6" stroke="#e5b842" strokeWidth="3" />
      <path d="M88 50 C104 35, 100 72, 80 66 Z" fill="#fff7d6" stroke="#e5b842" strokeWidth="3" />
      <rect x="31" y="34" width="48" height="48" rx="16" fill="#ffd94a" stroke="#c98d14" strokeWidth="4" />
      <circle cx="41" cy="62" r="4.5" fill="#ff7c7c" opacity="0.75" />
      <circle cx="69" cy="62" r="4.5" fill="#ff7c7c" opacity="0.75" />
      <rect x="42" y="49" width="6" height="9" rx="3" fill="#2b1e16" />
      <rect x="62" y="49" width="6" height="9" rx="3" fill="#2b1e16" />
      <circle cx="44" cy="51" r="1.8" fill="#ffffff" />
      <circle cx="64" cy="51" r="1.8" fill="#ffffff" />
      <path d="M49 63 Q55 69 61 63" fill="none" stroke="#2b1e16" strokeWidth="3" strokeLinecap="round" />
      <g transform="translate(68, 72) rotate(20)">
        <circle cx="8" cy="8" r="7" fill="#ffe066" stroke="#b57600" strokeWidth="2.5" />
        <rect x="14" y="6" width="16" height="4.5" rx="2" fill="#ffe066" stroke="#b57600" strokeWidth="2" />
        <rect x="24" y="10" width="4" height="5" fill="#ffe066" stroke="#b57600" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
