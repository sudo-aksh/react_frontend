import { SKINS } from "../data/gameData";

function AnimeHatSvg({ hatId }) {
  switch (hatId) {
    case "crown":
      return (
        <g>
          <polygon
            points="66,64 64,22 89,43 110,12 131,43 156,22 154,64"
            fill="#ffd166"
            stroke="#1c1018"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <polygon points="110,12 131,43 156,22 154,64 110,64" fill="#f59e0b" opacity="0.45" />
          <circle cx="110" cy="46" r="6.5" fill="#ef233c" stroke="#1c1018" strokeWidth="2.5" />
          <circle cx="84" cy="50" r="4.5" fill="#38bdf8" stroke="#1c1018" strokeWidth="2" />
          <circle cx="136" cy="50" r="4.5" fill="#4ade80" stroke="#1c1018" strokeWidth="2" />
          <path d="M74 34 L77 38" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "explorer":
      return (
        <g>
          <path d="M58 61 C62 20, 158 20, 162 61 Z" fill="#3b82f6" stroke="#1c1018" strokeWidth="4" />
          <path d="M112 22 C140 24, 158 38, 162 61 L112 61 Z" fill="#1d4ed8" opacity="0.55" />
          <path d="M52 58 Q125 46 184 63 Q132 72 52 63 Z" fill="#2563eb" stroke="#1c1018" strokeWidth="3.5" />
          <polygon points="108,30 100,43 108,43 104,54 118,39 110,39" fill="#fde047" stroke="#1c1018" strokeWidth="1.5" />
        </g>
      );
    case "wizard":
      return (
        <g>
          <ellipse cx="110" cy="60" rx="60" ry="12" fill="#6b21a8" stroke="#1c1018" strokeWidth="4" />
          <path d="M72 57 Q105 4 128 8 Q120 34 148 57 Z" fill="#9333ea" stroke="#1c1018" strokeWidth="4" strokeLinejoin="round" />
          <path d="M72 57 L148 57" stroke="#fde047" strokeWidth="6" strokeLinecap="round" />
          <text x="99" y="46" fontSize="20" fill="#fde047" stroke="#1c1018" strokeWidth="1">★</text>
        </g>
      );
    case "viking":
      return (
        <g>
          <path d="M62 61 C62 20, 158 20, 158 61 Z" fill="#cbd5e1" stroke="#1c1018" strokeWidth="4" />
          <path d="M110 21 C138 21, 158 36, 158 61 L110 61 Z" fill="#94a3b8" opacity="0.55" />
          <path d="M64 44 C34 32, 36 8, 56 14 C50 26, 58 33, 68 35 Z" fill="#fffbeb" stroke="#1c1018" strokeWidth="3.5" />
          <path d="M156 44 C186 32, 184 8, 164 14 C170 26, 162 33, 152 35 Z" fill="#fffbeb" stroke="#1c1018" strokeWidth="3.5" />
          <rect x="103" y="26" width="14" height="35" rx="4" fill="#facc15" stroke="#1c1018" strokeWidth="3" />
        </g>
      );
    case "halo":
      return (
        <g>
          <ellipse cx="110" cy="20" rx="44" ry="11" fill="none" stroke="#fde047" strokeWidth="9" />
          <ellipse cx="110" cy="20" rx="44" ry="11" fill="none" stroke="#1c1018" strokeWidth="2.5" />
          <polygon points="56,18 60,10 64,18 72,22 64,26 60,34 56,26 48,22" fill="#ffffff" />
          <polygon points="160,12 163,6 166,12 172,15 166,18 163,24 160,18 154,15" fill="#fef08a" />
        </g>
      );
    case "party":
    default:
      return (
        <g>
          <polygon
            points="110,6 76,61 144,61"
            fill="#ff477e"
            stroke="#1c1018"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <polygon points="110,6 144,61 114,61" fill="#be185d" opacity="0.35" />
          <path d="M87 46 L133 46" stroke="#fde047" strokeWidth="7" strokeLinecap="round" />
          <path d="M96 30 L124 30" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
          <circle cx="110" cy="7" r="9" fill="#fde047" stroke="#1c1018" strokeWidth="3.5" />
        </g>
      );
  }
}

export function BaarenCharacter({ hatId = "party", skinId = "classic", size = 190, emote = "idle" }) {
  const skin = SKINS.find((s) => s.id === skinId) || SKINS[0];
  const height = Math.round((size * 260) / 220);

  return (
    <svg
      className={`baaren-svg emote-${emote}`}
      viewBox="0 0 230 265"
      width={size}
      height={height}
      aria-hidden="true"
    >
      {/* Anime Ki / Power Aura */}
      <ellipse cx="112" cy="148" rx="88" ry="96" fill={skin.aura} />
      <path
        d="M42 150 Q26 105 56 68 Q40 112 52 146 Z"
        fill={skin.aura}
      />
      <path
        d="M182 150 Q198 105 168 68 Q184 112 172 146 Z"
        fill={skin.aura}
      />

      {/* Ground Shadow */}
      <ellipse cx="112" cy="246" rx="64" ry="11" fill="rgba(28, 16, 24, 0.25)" />

      {/* Billowing Anime Scarf Tail behind */}
      <path
        d="M148 138 Q196 126 212 154 Q188 164 166 156 Q192 176 202 194 Q168 188 142 158 Z"
        fill={skin.scarf}
        stroke={skin.scarfBorder}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M164 148 Q192 146 202 156" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.55" strokeLinecap="round" />

      {/* Ears with Cel Shading */}
      <circle cx="62" cy="64" r="21" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <circle cx="63" cy="65" r="11" fill={skin.belly} />
      <circle cx="162" cy="64" r="21" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <circle cx="161" cy="65" r="11" fill={skin.belly} />

      {/* Boots / Feet */}
      <rect x="64" y="208" width="38" height="29" rx="12" fill={skin.furShade} stroke={skin.furDark} strokeWidth="4" />
      <rect x="122" y="208" width="38" height="29" rx="12" fill={skin.furShade} stroke={skin.furDark} strokeWidth="4" />

      {/* Arms */}
      <rect x="33" y="142" width="30" height="54" rx="15" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <rect x="161" y="142" width="30" height="54" rx="15" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />

      {/* Torso + Cel Shadow */}
      <rect x="57" y="136" width="110" height="82" rx="28" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      <path d="M132 138 Q164 144 164 185 Q164 214 128 215 L118 215 Q148 180 132 138 Z" fill={skin.furShade} opacity="0.55" />
      <rect x="78" y="153" width="68" height="54" rx="22" fill={skin.belly} />

      {/* Scarf Collar */}
      <rect x="58" y="130" width="108" height="22" rx="10" fill={skin.scarf} stroke={skin.scarfBorder} strokeWidth="4" />
      <path d="M68 136 L140 136" stroke="#ffffff" strokeWidth="2.5" opacity="0.45" strokeLinecap="round" />

      {/* Anime Chibi Head */}
      <rect x="50" y="54" width="124" height="90" rx="40" fill={skin.fur} stroke={skin.furDark} strokeWidth="4" />
      {/* Cel highlight on top-left forehead */}
      <path d="M68 68 Q94 58 118 63" fill="none" stroke="#ffffff" strokeWidth="4" opacity="0.35" strokeLinecap="round" />
      {/* Hair tuft / anime ahoge */}
      <path d="M104 54 Q112 36 124 46 Q116 52 114 55 Z" fill={skin.fur} stroke={skin.furDark} strokeWidth="3.5" strokeLinejoin="round" />

      {/* Snout */}
      <ellipse cx="112" cy="116" rx="31" ry="20" fill={skin.belly} stroke={skin.furDark} strokeWidth="2.5" />
      <ellipse cx="112" cy="108" rx="10" ry="6.5" fill="#1c1018" />
      <ellipse cx="109" cy="106" rx="3" ry="1.5" fill="#ffffff" opacity="0.6" />
      {/* Cute Anime :3 Smile */}
      <path
        d="M99 120 Q105 128 112 121 Q119 128 125 120"
        fill="none"
        stroke="#1c1018"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Expressive Anime Eyebrows */}
      <path d="M69 75 Q80 68 92 75" fill="none" stroke={skin.furDark} strokeWidth="4" strokeLinecap="round" />
      <path d="M132 75 Q144 68 155 75" fill="none" stroke={skin.furDark} strokeWidth="4" strokeLinecap="round" />

      {/* Big Sparkly Anime Eyes */}
      <g>
        {/* Left Eye */}
        <ellipse cx="81" cy="94" rx="12" ry="15" fill="#ffffff" stroke="#1c1018" strokeWidth="3" />
        <ellipse cx="82" cy="95" rx="8.5" ry="11.5" fill={skin.eyeColor} />
        <ellipse cx="82" cy="96" rx="5" ry="7" fill="#1c1018" />
        <circle cx="78" cy="89" r="4" fill="#ffffff" />
        <circle cx="85" cy="101" r="2" fill="#ffffff" />
        <path d="M68 86 Q81 76 94 86" fill="none" stroke="#1c1018" strokeWidth="4.5" strokeLinecap="round" />

        {/* Right Eye */}
        <ellipse cx="143" cy="94" rx="12" ry="15" fill="#ffffff" stroke="#1c1018" strokeWidth="3" />
        <ellipse cx="142" cy="95" rx="8.5" ry="11.5" fill={skin.eyeColor} />
        <ellipse cx="142" cy="96" rx="5" ry="7" fill="#1c1018" />
        <circle cx="138" cy="89" r="4" fill="#ffffff" />
        <circle cx="145" cy="101" r="2" fill="#ffffff" />
        <path d="M130 86 Q143 76 156 86" fill="none" stroke="#1c1018" strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* Anime Cheek Blush /// */}
      <g stroke="#fb7185" strokeWidth="2.8" strokeLinecap="round" opacity="0.85">
        <line x1="60" y1="108" x2="64" y2="103" />
        <line x1="66" y1="109" x2="70" y2="104" />
        <line x1="154" y1="108" x2="158" y2="103" />
        <line x1="160" y1="109" x2="164" y2="104" />
      </g>

      {/* Hat Layer */}
      <g transform="translate(2, -2)">
        <AnimeHatSvg hatId={hatId} />
      </g>
    </svg>
  );
}

export function ShickaSprite({ size = 82 }) {
  const height = Math.round((size * 120) / 110);
  return (
    <svg className="shicka-svg" viewBox="0 0 116 126" width={size} height={height} aria-hidden="true">
      {/* Spirit Aura */}
      <circle cx="58" cy="62" r="46" fill="rgba(253, 224, 71, 0.34)" />

      {/* Translucent Anime Fairy Wings */}
      <path
        d="M32 52 C4 28, 6 76, 36 68 Z"
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="3"
        opacity="0.9"
      />
      <path
        d="M84 52 C112 28, 110 76, 80 68 Z"
        fill="#e0f2fe"
        stroke="#0284c7"
        strokeWidth="3"
        opacity="0.9"
      />

      {/* Body */}
      <rect x="33" y="34" width="50" height="50" rx="22" fill="#fde047" stroke="#1c1018" strokeWidth="3.8" />
      <path d="M44 41 Q58 36 72 41" fill="none" stroke="#ffffff" strokeWidth="3" opacity="0.6" strokeLinecap="round" />

      {/* Anime Spirit Eyes */}
      <ellipse cx="47" cy="57" rx="5.5" ry="7.5" fill="#1c1018" />
      <ellipse cx="69" cy="57" rx="5.5" ry="7.5" fill="#1c1018" />
      <circle cx="45.5" cy="54" r="2.3" fill="#ffffff" />
      <circle cx="67.5" cy="54" r="2.3" fill="#ffffff" />
      <circle cx="48.5" cy="60" r="1.2" fill="#fde047" />
      <circle cx="70.5" cy="60" r="1.2" fill="#fde047" />

      {/* Blush & Smile */}
      <line x1="38" y1="67" x2="41" y2="63" stroke="#fb7185" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="75" y1="67" x2="78" y2="63" stroke="#fb7185" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M52 68 Q58 74 64 68" fill="none" stroke="#1c1018" strokeWidth="2.8" strokeLinecap="round" />

      {/* Starry Golden Spirit Key */}
      <g transform="translate(70, 74) rotate(20)">
        <circle cx="8" cy="8" r="7.5" fill="#fde047" stroke="#1c1018" strokeWidth="2.5" />
        <rect x="14" y="6" width="16" height="4.5" rx="2" fill="#fde047" stroke="#1c1018" strokeWidth="2" />
        <rect x="24" y="10" width="4" height="5" fill="#fde047" stroke="#1c1018" strokeWidth="1.5" />
      </g>
    </svg>
  );
}
