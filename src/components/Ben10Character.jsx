import { BEN10_SKINS } from "../data/gameData";

function Ben10Gear({ hatId }) {
  switch (hatId) {
    case "party":
      return (
        <g>
          <polygon
            points="110,4 80,50 140,50"
            fill="#ef4444"
            stroke="#0f172a"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M90 36 L130 36" stroke="#22c55e" strokeWidth="6" strokeLinecap="round" />
          <circle cx="110" cy="4" r="8" fill="#39ff14" stroke="#0f172a" strokeWidth="3" />
        </g>
      );
    case "visor":
      return (
        <g>
          <rect
            x="72"
            y="66"
            width="76"
            height="18"
            rx="6"
            fill="#06b6d4"
            fillOpacity="0.85"
            stroke="#0f172a"
            strokeWidth="3.5"
          />
          <line x1="82" y1="71" x2="102" y2="71" stroke="#cffafe" strokeWidth="3" strokeLinecap="round" />
          <circle cx="144" cy="75" r="4" fill="#39ff14" />
        </g>
      );
    case "ultimatrix":
      return (
        <g>
          <ellipse cx="110" cy="22" rx="38" ry="10" fill="none" stroke="#39ff14" strokeWidth="6" />
          <circle cx="72" cy="22" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <circle cx="148" cy="22" r="5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <circle cx="110" cy="12" r="6" fill="#22c55e" stroke="#0f172a" strokeWidth="2.5" />
        </g>
      );
    case "crown":
      return (
        <g>
          <polygon
            points="72,48 72,18 92,34 110,10 128,34 148,18 148,48"
            fill="#facc15"
            stroke="#0f172a"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="110" cy="34" r="6" fill="#22c55e" stroke="#0f172a" strokeWidth="2" />
        </g>
      );
    case "alienx":
      return (
        <g>
          <circle cx="62" cy="26" r="4" fill="#a855f7" />
          <circle cx="158" cy="28" r="4" fill="#22d3ee" />
          <circle cx="110" cy="16" r="6" fill="#f8fafc" stroke="#a855f7" strokeWidth="3" />
          <ellipse cx="110" cy="24" rx="46" ry="12" fill="none" stroke="#a855f7" strokeWidth="3.5" strokeDasharray="8 6" />
        </g>
      );
    case "proto":
    default:
      return (
        <g>
          {/* Floating mini Omnitrix badge crest above head */}
          <circle cx="110" cy="22" r="11" fill="#0f172a" stroke="#22c55e" strokeWidth="3" />
          <polygon points="103,15 117,15 110,22" fill="#39ff14" />
          <polygon points="103,29 117,29 110,22" fill="#39ff14" />
        </g>
      );
  }
}

function OmnitrixSymbol({ cx, cy, r = 11 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
      <polygon points={`${cx - r * 0.6},${cy - r * 0.65} ${cx + r * 0.6},${cy - r * 0.65} ${cx},${cy}`} fill="#39ff14" />
      <polygon points={`${cx - r * 0.6},${cy + r * 0.65} ${cx + r * 0.6},${cy + r * 0.65} ${cx},${cy}`} fill="#39ff14" />
    </g>
  );
}

export function Ben10Character({ hatId = "proto", skinId = "ben", size = 190, emote = "idle" }) {
  const skin = BEN10_SKINS.find((s) => s.id === skinId) || BEN10_SKINS[0];
  const height = Math.round((size * 260) / 220);
  const isFourArms = skinId === "fourarms";
  const isHeatblast = skinId === "heatblast";
  const isXlr8 = skinId === "xlr8";
  const isDiamond = skinId === "diamondhead";

  return (
    <svg
      className={`baaren-svg emote-${emote}`}
      viewBox="0 0 220 260"
      width={size}
      height={height}
      aria-hidden="true"
    >
      {/* Energy Shadow */}
      <ellipse cx="110" cy="242" rx="64" ry="12" fill="rgba(22, 163, 74, 0.28)" />

      {/* Four Arms extra upper arms */}
      {isFourArms && (
        <>
          <rect x="18" y="114" width="24" height="46" rx="10" fill={skin.skin} stroke="#0f172a" strokeWidth="4" transform="rotate(-18 30 135)" />
          <rect x="178" y="114" width="24" height="46" rx="10" fill={skin.skin} stroke="#0f172a" strokeWidth="4" transform="rotate(18 190 135)" />
        </>
      )}

      {/* Diamondhead back crystal shards */}
      {isDiamond && (
        <>
          <polygon points="52,126 32,88 64,110" fill="#22d3ee" stroke="#0f172a" strokeWidth="3.5" />
          <polygon points="168,126 188,88 156,110" fill="#22d3ee" stroke="#0f172a" strokeWidth="3.5" />
        </>
      )}

      {/* Legs */}
      <rect x="72" y="182" width="32" height="54" rx="10" fill={skin.pants} stroke="#0f172a" strokeWidth="4" />
      <rect x="116" y="182" width="32" height="54" rx="10" fill={skin.pants} stroke="#0f172a" strokeWidth="4" />
      <rect x="68" y="222" width="38" height="16" rx="7" fill="#0f172a" />
      <rect x="114" y="222" width="38" height="16" rx="7" fill="#0f172a" />

      {/* Left Arm + Wrist Omnitrix */}
      <rect x="38" y="122" width="26" height="58" rx="11" fill={skin.jacket} stroke="#0f172a" strokeWidth="4" />
      <rect x="38" y="160" width="26" height="20" rx="8" fill={skin.skin} stroke="#0f172a" strokeWidth="3.5" />
      <rect x="36" y="152" width="30" height="14" rx="4" fill="#0f172a" stroke="#22c55e" strokeWidth="2.5" />
      <circle cx="51" cy="159" r="4.5" fill="#39ff14" />

      {/* Right Arm */}
      <rect x="156" y="122" width="26" height="58" rx="11" fill={skin.jacket} stroke="#0f172a" strokeWidth="4" />
      <rect x="156" y="160" width="26" height="20" rx="8" fill={skin.skin} stroke="#0f172a" strokeWidth="3.5" />

      {/* Torso / #10 Jacket */}
      <rect x="64" y="118" width="92" height="70" rx="18" fill={skin.jacket} stroke="#0f172a" strokeWidth="4" />
      <rect x="94" y="118" width="32" height="70" fill={skin.shirt} />
      <rect x="78" y="118" width="12" height="70" fill={skin.stripe} />
      {/* Hero #10 Badge or Omnitrix Chest Core */}
      {skinId === "ben" ? (
        <text x="134" y="144" fontSize="14" fontWeight="900" fill="#ffffff" stroke="#0f172a" strokeWidth="0.8">
          10
        </text>
      ) : null}
      <OmnitrixSymbol cx={110} cy={150} r={12} />

      {/* Head */}
      <rect x="66" y="44" width="88" height="76" rx={isDiamond ? 10 : 22} fill={skin.skin} stroke="#0f172a" strokeWidth="4" />

      {/* Form-specific head details */}
      {isHeatblast ? (
        <>
          <polygon points="74,48 92,16 106,42 122,14 142,46" fill="#facc15" stroke="#dc2626" strokeWidth="3" />
          <path d="M84 82 L94 94 M136 82 L126 94" stroke="#7f1d1d" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : isXlr8 ? (
        <>
          <path d="M66 64 C66 36, 154 36, 154 64 Z" fill="#0f172a" stroke="#0284c7" strokeWidth="3" />
          <polygon points="110,24 100,48 120,48" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        </>
      ) : isDiamond ? (
        <>
          <polygon points="94,44 108,20 122,44" fill="#67e8f9" stroke="#0f172a" strokeWidth="3" />
        </>
      ) : (
        /* Hair */
        <path
          d="M64 68 C64 38, 156 38, 156 68 C144 54, 126 50, 110 54 C94 50, 76 54, 64 68 Z"
          fill={skin.hair}
          stroke="#0f172a"
          strokeWidth="3.5"
        />
      )}

      {/* Eyes */}
      <rect x="80" y="74" width="16" height="16" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <rect x="124" y="74" width="16" height="16" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <circle cx="88" cy="82" r="5" fill={skin.eye} />
      <circle cx="132" cy="82" r="5" fill={skin.eye} />
      <circle cx="89" cy="80" r="2" fill="#ffffff" />
      <circle cx="133" cy="80" r="2" fill="#ffffff" />

      {/* Four Arms upper extra eyes */}
      {isFourArms && (
        <>
          <circle cx="84" cy="64" r="4.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
          <circle cx="136" cy="64" r="4.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
        </>
      )}

      {/* Confident Hero Smile */}
      <path d="M96 102 Q110 112 124 102" fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />

      <Ben10Gear hatId={hatId} />
    </svg>
  );
}

export function OmnitrixBuddySprite({ size = 82 }) {
  const height = Math.round((size * 116) / 110);
  return (
    <svg className="shicka-svg" viewBox="0 0 110 116" width={size} height={height} aria-hidden="true">
      {/* Glow Halo */}
      <circle cx="55" cy="58" r="44" fill="rgba(57, 255, 20, 0.24)" />
      {/* Tech Wings */}
      <path d="M18 54 L32 42 L32 72 Z" fill="#22c55e" stroke="#0f172a" strokeWidth="3" />
      <path d="M92 54 L78 42 L78 72 Z" fill="#22c55e" stroke="#0f172a" strokeWidth="3" />
      {/* Omnitrix Core Ring */}
      <circle cx="55" cy="58" r="30" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
      <circle cx="55" cy="58" r="23" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
      {/* Iconic Green Hourglass */}
      <polygon points="41,43 69,43 55,58" fill="#39ff14" />
      <polygon points="41,73 69,73 55,58" fill="#39ff14" />
      {/* Corner Dial Pins */}
      <circle cx="55" cy="30" r="3.5" fill="#39ff14" />
      <circle cx="55" cy="86" r="3.5" fill="#39ff14" />
      <circle cx="27" cy="58" r="3.5" fill="#39ff14" />
      <circle cx="83" cy="58" r="3.5" fill="#39ff14" />
    </svg>
  );
}

export function OmnitrixWatchLogo({ size = 44, className = "" }) {
  return (
    <svg
      className={`omnitrix-watch-svg ${className}`.trim()}
      viewBox="0 0 120 120"
      width={size}
      height={size}
      aria-hidden="true"
    >
      {/* Top & Bottom Watch Straps */}
      <rect x="38" y="4" width="44" height="26" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
      <rect x="46" y="8" width="8" height="16" rx="2" fill="#22c55e" />
      <rect x="66" y="8" width="8" height="16" rx="2" fill="#22c55e" />

      <rect x="38" y="90" width="44" height="26" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
      <rect x="46" y="96" width="8" height="16" rx="2" fill="#22c55e" />
      <rect x="66" y="96" width="8" height="16" rx="2" fill="#22c55e" />

      {/* Outer Metallic Watch Bezel */}
      <circle cx="60" cy="60" r="42" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
      <circle cx="60" cy="60" r="35" fill="#334155" stroke="#0f172a" strokeWidth="3" />

      {/* 4 Green Latch Nodes */}
      <circle cx="60" cy="21" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />
      <circle cx="60" cy="99" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />
      <circle cx="21" cy="60" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />
      <circle cx="99" cy="60" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />

      {/* Dark Dial Face */}
      <circle cx="60" cy="60" r="28" fill="#090d16" stroke="#e2e8f0" strokeWidth="2.5" />

      {/* Iconic Neon-Green Hourglass Core */}
      <polygon
        points="40,38 80,38 60,60"
        fill="#39ff14"
        stroke="#15803d"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="40,82 80,82 60,60"
        fill="#39ff14"
        stroke="#15803d"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Subtle Core Highlight */}
      <circle cx="60" cy="60" r="4" fill="#bbf7d0" opacity="0.85" />
    </svg>
  );
}
