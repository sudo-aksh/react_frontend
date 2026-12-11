import { BEN10_SKINS } from "../data/gameData";

function Ben10Gear({ hatId, offsetY = 0 }) {
  return (
    <g transform={`translate(0, ${offsetY})`}>
      {(() => {
        switch (hatId) {
          case "party":
            return (
              <g>
                <polygon
                  points="110,2 82,46 138,46"
                  fill="#ef4444"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path d="M91 34 L129 34" stroke="#39ff14" strokeWidth="5.5" strokeLinecap="round" />
                <circle cx="110" cy="4" r="7" fill="#39ff14" stroke="#0f172a" strokeWidth="2.5" />
              </g>
            );
          case "visor":
            return (
              <g>
                <rect
                  x="74"
                  y="63"
                  width="72"
                  height="16"
                  rx="6"
                  fill="#06b6d4"
                  fillOpacity="0.82"
                  stroke="#0f172a"
                  strokeWidth="3"
                />
                <line x1="82" y1="68" x2="100" y2="68" stroke="#cffafe" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="141" cy="71" r="3.5" fill="#39ff14" />
              </g>
            );
          case "ultimatrix":
            return (
              <g>
                <ellipse cx="110" cy="20" rx="38" ry="9" fill="none" stroke="#39ff14" strokeWidth="5.5" />
                <circle cx="72" cy="20" r="4.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
                <circle cx="148" cy="20" r="4.5" fill="#facc15" stroke="#0f172a" strokeWidth="2" />
                <circle cx="110" cy="11" r="5.5" fill="#22c55e" stroke="#0f172a" strokeWidth="2.5" />
              </g>
            );
          case "crown":
            return (
              <g>
                <polygon
                  points="74,46 74,18 93,33 110,10 127,33 146,18 146,46"
                  fill="#facc15"
                  stroke="#0f172a"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <circle cx="110" cy="33" r="5.5" fill="#22c55e" stroke="#0f172a" strokeWidth="2" />
              </g>
            );
          case "alienx":
            return (
              <g>
                <circle cx="62" cy="24" r="3.5" fill="#a855f7" />
                <circle cx="158" cy="26" r="3.5" fill="#22d3ee" />
                <circle cx="110" cy="14" r="5.5" fill="#f8fafc" stroke="#a855f7" strokeWidth="2.5" />
                <ellipse
                  cx="110"
                  cy="22"
                  rx="44"
                  ry="11"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="3"
                  strokeDasharray="7 5"
                />
              </g>
            );
          case "proto":
          default:
            return null;
        }
      })()}
    </g>
  );
}

function OmnitrixBadge({ cx, cy, r = 11 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 2} fill="rgba(57, 255, 20, 0.35)" />
      <circle cx={cx} cy={cy} r={r} fill="#0f172a" stroke="#f8fafc" strokeWidth="2.4" />
      <polygon
        points={`${cx - r * 0.62},${cy - r * 0.66} ${cx + r * 0.62},${cy - r * 0.66} ${cx},${cy}`}
        fill="#39ff14"
      />
      <polygon
        points={`${cx - r * 0.62},${cy + r * 0.66} ${cx + r * 0.62},${cy + r * 0.66} ${cx},${cy}`}
        fill="#39ff14"
      />
    </g>
  );
}

function HeatblastSvg() {
  return (
    <g>
      {/* Blazing Heat Aura */}
      <ellipse cx="110" cy="140" rx="76" ry="96" fill="rgba(251, 146, 60, 0.14)" />

      {/* Legs - Magma Core + Charcoal Rock Armor */}
      <path d="M74 180 L98 180 L95 234 L70 234 Z" fill="#f97316" stroke="#290f07" strokeWidth="3.5" />
      <path d="M122 180 L146 180 L150 234 L125 234 Z" fill="#f97316" stroke="#290f07" strokeWidth="3.5" />
      {/* Rock knee & shin plates */}
      <polygon points="71,196 97,192 95,216 70,214" fill="#3b180e" stroke="#1c0a04" strokeWidth="2.5" />
      <polygon points="123,192 149,196 150,214 125,216" fill="#3b180e" stroke="#1c0a04" strokeWidth="2.5" />
      <polygon points="66,224 98,224 96,240 62,240" fill="#2b1008" stroke="#1c0a04" strokeWidth="3" />
      <polygon points="122,224 154,224 158,240 124,240" fill="#2b1008" stroke="#1c0a04" strokeWidth="3" />

      {/* Arms - Volcanic Rock Plates with Glowing Lava Cracks */}
      <path d="M38 118 L66 124 L60 176 L32 168 Z" fill="#fb923c" stroke="#290f07" strokeWidth="3.5" />
      <path d="M182 118 L154 124 L160 176 L188 168 Z" fill="#fb923c" stroke="#290f07" strokeWidth="3.5" />
      {/* Shoulder Volcano Vents */}
      <polygon points="38,108 68,116 62,138 30,130" fill="#3b180e" stroke="#1c0a04" strokeWidth="3" />
      <polygon points="182,108 152,116 158,138 190,130" fill="#3b180e" stroke="#1c0a04" strokeWidth="3" />
      {/* Forearm Gauntlets & Flame Fists */}
      <polygon points="31,152 61,156 57,184 27,180" fill="#2b1008" stroke="#1c0a04" strokeWidth="3" />
      <polygon points="189,152 159,156 163,184 193,180" fill="#2b1008" stroke="#1c0a04" strokeWidth="3" />
      <circle cx="42" cy="186" r="11" fill="#facc15" stroke="#dc2626" strokeWidth="3" />
      <circle cx="178" cy="186" r="11" fill="#facc15" stroke="#dc2626" strokeWidth="3" />

      {/* Muscular Tapered Magma Torso */}
      <polygon points="62,114 158,114 144,184 76,184" fill="#ea580c" stroke="#290f07" strokeWidth="4" />
      {/* Segmented Obsidian Chest Plates */}
      <polygon points="66,118 106,126 102,152 72,146" fill="#3b180e" stroke="#1c0a04" strokeWidth="2.5" />
      <polygon points="154,118 114,126 118,152 148,146" fill="#3b180e" stroke="#1c0a04" strokeWidth="2.5" />
      <polygon points="76,154 104,158 104,178 80,176" fill="#3b180e" stroke="#1c0a04" strokeWidth="2.5" />
      <polygon points="144,154 116,158 116,178 140,176" fill="#3b180e" stroke="#1c0a04" strokeWidth="2.5" />
      {/* Glowing Lava Veins */}
      <path d="M110 124 L110 180 M76 150 L144 150" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />

      {/* Omnitrix Core on Chest */}
      <OmnitrixBadge cx={110} cy={142} r={11.5} />

      {/* Blazing Multi-Layered Fire Hair */}
      <path
        d="M72 64 C56 36, 78 14, 92 28 C94 6, 118 2, 122 24 C138 8, 162 28, 148 64 Z"
        fill="#dc2626"
        stroke="#7f1d1d"
        strokeWidth="3"
      />
      <path
        d="M78 62 C70 38, 86 22, 98 34 C102 14, 120 14, 122 34 C134 20, 148 36, 140 62 Z"
        fill="#f97316"
      />
      <path
        d="M88 58 C86 40, 98 30, 106 42 C110 26, 122 30, 122 44 C130 34, 136 44, 130 58 Z"
        fill="#fde047"
      />

      {/* Volcanic Head */}
      <path
        d="M76 54 L144 54 L138 108 L110 118 L82 108 Z"
        fill="#3b180e"
        stroke="#1c0a04"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Glowing Magma Face Cracks */}
      <path d="M84 62 L94 74 M136 62 L126 74 M110 56 L110 72" stroke="#fb923c" strokeWidth="3" strokeLinecap="round" />
      {/* Fierce Glowing Pyronite Eyes */}
      <polygon points="84,74 102,80 98,90 84,84" fill="#fef08a" stroke="#f97316" strokeWidth="1.5" />
      <polygon points="136,74 118,80 122,90 136,84" fill="#fef08a" stroke="#f97316" strokeWidth="1.5" />
      {/* Molten Grin */}
      <path d="M94 98 L102 103 L110 99 L118 103 L126 98" fill="none" stroke="#fef08a" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

function Xlr8Svg() {
  return (
    <g>
      {/* Speed Motion Lines */}
      <line x1="14" y1="90" x2="54" y2="90" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
      <line x1="8" y1="138" x2="46" y2="138" stroke="#39ff14" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      <line x1="18" y1="196" x2="56" y2="196" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />

      {/* Striped Raptor Tail */}
      <path
        d="M84 176 C46 184, 24 166, 20 144 C32 152, 54 164, 86 164 Z"
        fill="#0284c7"
        stroke="#0f172a"
        strokeWidth="3.5"
      />
      <path d="M40 162 L46 172 M58 166 L62 176" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />

      {/* Raptor Legs + Iconic Kinetic Wheel Feet */}
      <path d="M84 180 L102 180 L94 216 L76 216 Z" fill="#0f172a" stroke="#0284c7" strokeWidth="2.5" />
      <path d="M118 180 L136 180 L144 216 L126 216 Z" fill="#0f172a" stroke="#0284c7" strokeWidth="2.5" />
      {/* Kinetic Roller Balls */}
      <circle cx="84" cy="228" r="13" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
      <circle cx="84" cy="228" r="5" fill="#38bdf8" />
      <circle cx="136" cy="228" r="13" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
      <circle cx="136" cy="228" r="5" fill="#38bdf8" />

      {/* Sleek Clawed Arms */}
      <path d="M74 124 L42 146 L48 166 L76 144 Z" fill="#0f172a" stroke="#0284c7" strokeWidth="3" />
      <path d="M146 124 L178 146 L172 166 L144 144 Z" fill="#0f172a" stroke="#0284c7" strokeWidth="3" />
      {/* 3-Claw Blue Hands */}
      <path d="M36 160 L28 174 M42 164 L38 178 M48 164 L48 177" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M184 160 L192 174 M178 164 L182 178 M172 164 L172 177" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />

      {/* Sleek Aerodynamic Torso */}
      <polygon points="74,116 146,116 134,182 86,182" fill="#0f172a" stroke="#0284c7" strokeWidth="3.5" />
      <polygon points="88,118 132,118 124,180 96,180" fill="#0284c7" />
      <polygon points="103,118 117,118 114,180 106,180" fill="#f8fafc" />
      <OmnitrixBadge cx={110} cy={146} r={10.5} />

      {/* Aerodynamic Cone Helmet & Speed Visor */}
      <path
        d="M72 78 C70 46, 94 24, 118 12 C132 28, 148 52, 146 82 L134 112 L86 112 Z"
        fill="#0f172a"
        stroke="#0284c7"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Blue Cheek Fins */}
      <polygon points="72,82 58,76 76,96" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
      <polygon points="146,82 160,76 142,96" fill="#0284c7" stroke="#0f172a" strokeWidth="2.5" />
      {/* Helmet Blue Crest Highlight */}
      <path d="M108 24 L114 54" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />

      {/* Glowing Cyber-Blue Visor Shield */}
      <path
        d="M80 72 Q110 62 140 72 L134 94 Q110 100 86 94 Z"
        fill="#0369a1"
        stroke="#38bdf8"
        strokeWidth="3"
      />
      {/* Glowing Green Eyes Behind Visor */}
      <polygon points="88,78 104,81 100,88 88,85" fill="#39ff14" />
      <polygon points="132,78 116,81 120,88 132,85" fill="#39ff14" />
      {/* Visor Glare */}
      <line x1="90" y1="71" x2="108" y2="69" stroke="#e0f2fe" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function DiamondheadSvg() {
  return (
    <g>
      {/* Massive Back Crystal Spikes */}
      <polygon points="56,120 26,64 74,98" fill="#0891b2" stroke="#0f172a" strokeWidth="3.5" strokeLinejoin="round" />
      <polygon points="164,120 194,64 146,98" fill="#0891b2" stroke="#0f172a" strokeWidth="3.5" strokeLinejoin="round" />
      <polygon points="72,112 52,72 86,98" fill="#67e8f9" stroke="#0f172a" strokeWidth="2.5" />
      <polygon points="148,112 168,72 134,98" fill="#67e8f9" stroke="#0f172a" strokeWidth="2.5" />

      {/* Crystal Legs */}
      <polygon points="74,182 102,182 98,236 70,236" fill="#0e7490" stroke="#0f172a" strokeWidth="3.5" />
      <polygon points="118,182 146,182 150,236 122,236" fill="#0e7490" stroke="#0f172a" strokeWidth="3.5" />
      <polygon points="76,184 94,184 90,226 74,226" fill="#22d3ee" />
      <polygon points="126,184 144,184 146,226 130,226" fill="#22d3ee" />

      {/* Left Crystal Arm */}
      <polygon points="62,120 34,132 30,174 56,174" fill="#22d3ee" stroke="#0f172a" strokeWidth="3.5" />
      <polygon points="34,132 48,132 46,170 34,170" fill="#a5f3fc" opacity="0.65" />

      {/* Right Arm Morphed into Giant Diamond Blade! */}
      <polygon points="158,120 186,132 182,164 158,158" fill="#22d3ee" stroke="#0f172a" strokeWidth="3.5" />
      <polygon
        points="168,154 196,162 204,218 164,182"
        fill="#67e8f9"
        stroke="#0f172a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <polygon points="182,162 194,166 200,210 184,182" fill="#ecfeff" opacity="0.85" />

      {/* Broad Chiseled Torso (Classic Ben 10 Black/White Uniform Split) */}
      <polygon points="60,114 160,114 146,184 74,184" fill="#0f172a" stroke="#0f172a" strokeWidth="4" />
      {/* White Left Half */}
      <polygon points="62,116 110,116 110,182 76,182" fill="#f8fafc" />
      {/* Crystal Shoulder Armor */}
      <polygon points="56,110 86,114 78,134 52,126" fill="#22d3ee" stroke="#0f172a" strokeWidth="3" />
      <polygon points="164,110 134,114 142,134 168,126" fill="#22d3ee" stroke="#0f172a" strokeWidth="3" />
      {/* Green Belt Accent & Chest Omnitrix */}
      <rect x="74" y="172" width="72" height="10" fill="#22c55e" stroke="#0f172a" strokeWidth="2.5" />
      <OmnitrixBadge cx={110} cy={144} r={11.5} />

      {/* Faceted Crystal Head & Crest */}
      <polygon
        points="110,16 144,46 138,108 110,118 82,108 76,46"
        fill="#22d3ee"
        stroke="#0f172a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Crystal Facet Shading */}
      <polygon points="110,16 144,46 110,56" fill="#a5f3fc" opacity="0.8" />
      <polygon points="110,16 76,46 110,56" fill="#67e8f9" opacity="0.85" />
      <polygon points="110,56 144,46 138,108 110,118" fill="#06b6d4" opacity="0.45" />

      {/* Sharp Golden Petrosapien Eyes */}
      <polygon points="84,72 103,78 100,88 84,82" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
      <polygon points="136,72 117,78 120,88 136,82" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
      {/* Chiseled Jaw Line */}
      <path d="M96 100 L110 104 L124 100" fill="none" stroke="#0e7490" strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

function FourArmsSvg() {
  return (
    <g>
      {/* Heavyweight Crimson Legs */}
      <rect x="70" y="182" width="34" height="54" rx="8" fill="#b91c1c" stroke="#0f172a" strokeWidth="4" />
      <rect x="116" y="182" width="34" height="54" rx="8" fill="#b91c1c" stroke="#0f172a" strokeWidth="4" />
      <rect x="68" y="218" width="38" height="20" rx="6" fill="#18181b" stroke="#0f172a" strokeWidth="3" />
      <rect x="114" y="218" width="38" height="20" rx="6" fill="#18181b" stroke="#0f172a" strokeWidth="3" />

      {/* Upper Pair of Huge Flexing Arms */}
      <path d="M58 112 C28 96, 14 114, 18 144 L40 146 C38 126, 48 120, 62 128 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3.5" />
      <path d="M162 112 C192 96, 206 114, 202 144 L180 146 C182 126, 172 120, 158 128 Z" fill="#dc2626" stroke="#0f172a" strokeWidth="3.5" />
      {/* Black Wrist Bracers & Clenched Fists */}
      <rect x="14" y="138" width="28" height="14" rx="4" fill="#18181b" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="28" cy="160" r="12" fill="#b91c1c" stroke="#0f172a" strokeWidth="3.5" />
      <rect x="178" y="138" width="28" height="14" rx="4" fill="#18181b" stroke="#0f172a" strokeWidth="2.5" />
      <circle cx="192" cy="160" r="12" fill="#b91c1c" stroke="#0f172a" strokeWidth="3.5" />

      {/* Lower Pair of Muscular Arms */}
      <rect x="34" y="148" width="24" height="44" rx="10" fill="#b91c1c" stroke="#0f172a" strokeWidth="3.5" transform="rotate(14 46 168)" />
      <rect x="162" y="148" width="24" height="44" rx="10" fill="#b91c1c" stroke="#0f172a" strokeWidth="3.5" transform="rotate(-14 174 168)" />
      <rect x="28" y="176" width="24" height="12" rx="4" fill="#18181b" stroke="#0f172a" strokeWidth="2.5" />
      <rect x="168" y="176" width="24" height="12" rx="4" fill="#18181b" stroke="#0f172a" strokeWidth="2.5" />

      {/* Massive Broad Tetramand Torso */}
      <polygon points="52,110 168,110 152,188 68,188" fill="#dc2626" stroke="#0f172a" strokeWidth="4" strokeLinejoin="round" />
      {/* Sleeveless Black/White Tank Top */}
      <polygon points="66,110 154,110 144,186 76,186" fill="#18181b" />
      <polygon points="94,110 126,110 122,186 98,186" fill="#f8fafc" />
      {/* Gold Hero Belt */}
      <rect x="68" y="172" width="84" height="12" rx="3" fill="#facc15" stroke="#0f172a" strokeWidth="3" />
      {/* Omnitrix on Chest */}
      <OmnitrixBadge cx={110} cy={142} r={12} />

      {/* Tetramand Head & Jaw */}
      <rect x="72" y="42" width="76" height="72" rx="18" fill="#b91c1c" stroke="#0f172a" strokeWidth="4" />
      {/* Iconic Black Forehead & Chin Stripe */}
      <polygon points="104,42 116,42 113,74 107,74" fill="#18181b" />
      <polygon points="104,104 116,104 113,114 107,114" fill="#18181b" />
      {/* Mohawk Crest */}
      <polygon points="104,28 116,28 118,44 102,44" fill="#18181b" stroke="#0f172a" strokeWidth="2.5" />

      {/* FOUR Fierce Golden Eyes */}
      <polygon points="81,74 99,79 97,88 81,84" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
      <polygon points="139,74 121,79 123,88 139,84" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
      <ellipse cx="90" cy="64" rx="7" ry="4.5" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />
      <ellipse cx="130" cy="64" rx="7" ry="4.5" fill="#fef08a" stroke="#0f172a" strokeWidth="2" />

      {/* Confident Battle Grin */}
      <path d="M93 97 Q110 106 127 97" fill="none" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" />
      <path d="M99 99 L102 103 M121 99 L118 103" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function HumanBenSvg() {
  const skin = BEN10_SKINS[0];
  return (
    <g>
      {/* Legs & Sneakers */}
      <rect x="74" y="182" width="30" height="46" rx="8" fill={skin.pants} stroke="#0f172a" strokeWidth="3.5" />
      <rect x="116" y="182" width="30" height="46" rx="8" fill={skin.pants} stroke="#0f172a" strokeWidth="3.5" />
      <rect x="70" y="220" width="36" height="16" rx="7" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
      <rect x="114" y="220" width="36" height="16" rx="7" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />

      {/* Left Arm Raised with Iconic Wrist Omnitrix */}
      <rect x="36" y="122" width="26" height="56" rx="11" fill={skin.jacket} stroke="#0f172a" strokeWidth="3.5" />
      <rect x="36" y="160" width="26" height="20" rx="8" fill={skin.skin} stroke="#0f172a" strokeWidth="3" />
      <rect x="33" y="150" width="32" height="14" rx="4" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
      <circle cx="49" cy="157" r="5" fill="#39ff14" />

      {/* Right Arm */}
      <rect x="158" y="122" width="26" height="56" rx="11" fill={skin.jacket} stroke="#0f172a" strokeWidth="3.5" />
      <rect x="158" y="160" width="26" height="20" rx="8" fill={skin.skin} stroke="#0f172a" strokeWidth="3" />

      {/* #10 Hero Jacket */}
      <rect x="64" y="118" width="92" height="68" rx="16" fill={skin.jacket} stroke="#0f172a" strokeWidth="4" />
      <rect x="94" y="118" width="32" height="68" fill="#0f172a" />
      <rect x="78" y="118" width="12" height="68" fill="#ffffff" />
      <text x="133" y="144" fontSize="14" fontWeight="900" fill="#ffffff" stroke="#0f172a" strokeWidth="0.6">
        10
      </text>
      <OmnitrixBadge cx={110} cy={150} r={10.5} />

      {/* Head & Spiky Brown Hair */}
      <rect x="68" y="46" width="84" height="74" rx="22" fill={skin.skin} stroke="#0f172a" strokeWidth="4" />
      <path
        d="M64 68 C64 36, 156 36, 156 68 C144 52, 128 52, 118 56 L112 44 L102 56 C90 50, 74 56, 64 68 Z"
        fill={skin.hair}
        stroke="#0f172a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Bright Green Hero Eyes */}
      <rect x="81" y="75" width="15" height="16" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <rect x="124" y="75" width="15" height="16" rx="5" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
      <circle cx="88.5" cy="83" r="5" fill="#22c55e" />
      <circle cx="131.5" cy="83" r="5" fill="#22c55e" />
      <circle cx="90" cy="81" r="2" fill="#ffffff" />
      <circle cx="133" cy="81" r="2" fill="#ffffff" />

      {/* Confident Smile */}
      <path d="M96 102 Q110 112 124 102" fill="none" stroke="#0f172a" strokeWidth="3.8" strokeLinecap="round" />
    </g>
  );
}

export function Ben10Character({ hatId = "proto", skinId = "ben", size = 190, emote = "idle" }) {
  const height = Math.round((size * 260) / 220);

  return (
    <svg
      className={`baaren-svg emote-${emote}`}
      viewBox="0 0 220 260"
      width={size}
      height={height}
      aria-hidden="true"
    >
      {/* Energy Ground Shadow */}
      <ellipse cx="110" cy="244" rx="66" ry="11" fill="rgba(22, 163, 74, 0.28)" />

      {skinId === "heatblast" ? (
        <HeatblastSvg />
      ) : skinId === "xlr8" ? (
        <Xlr8Svg />
      ) : skinId === "diamondhead" ? (
        <DiamondheadSvg />
      ) : skinId === "fourarms" ? (
        <FourArmsSvg />
      ) : (
        <HumanBenSvg />
      )}

      <Ben10Gear hatId={hatId} offsetY={skinId === "xlr8" || skinId === "diamondhead" ? -6 : 0} />
    </svg>
  );
}

export function OmnitrixBuddySprite({ size = 82 }) {
  const height = Math.round((size * 116) / 110);
  return (
    <svg className="shicka-svg" viewBox="0 0 110 116" width={size} height={height} aria-hidden="true">
      <circle cx="55" cy="58" r="44" fill="rgba(57, 255, 20, 0.24)" />
      <path d="M18 54 L32 42 L32 72 Z" fill="#22c55e" stroke="#0f172a" strokeWidth="3" />
      <path d="M92 54 L78 42 L78 72 Z" fill="#22c55e" stroke="#0f172a" strokeWidth="3" />
      <circle cx="55" cy="58" r="30" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
      <circle cx="55" cy="58" r="23" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
      <polygon points="41,43 69,43 55,58" fill="#39ff14" />
      <polygon points="41,73 69,73 55,58" fill="#39ff14" />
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
      <rect x="38" y="4" width="44" height="26" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
      <rect x="46" y="8" width="8" height="16" rx="2" fill="#22c55e" />
      <rect x="66" y="8" width="8" height="16" rx="2" fill="#22c55e" />

      <rect x="38" y="90" width="44" height="26" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="4" />
      <rect x="46" y="96" width="8" height="16" rx="2" fill="#22c55e" />
      <rect x="66" y="96" width="8" height="16" rx="2" fill="#22c55e" />

      <circle cx="60" cy="60" r="42" fill="#cbd5e1" stroke="#0f172a" strokeWidth="4.5" />
      <circle cx="60" cy="60" r="35" fill="#334155" stroke="#0f172a" strokeWidth="3" />

      <circle cx="60" cy="21" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />
      <circle cx="60" cy="99" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />
      <circle cx="21" cy="60" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />
      <circle cx="99" cy="60" r="4.5" fill="#39ff14" stroke="#0f172a" strokeWidth="2" />

      <circle cx="60" cy="60" r="28" fill="#090d16" stroke="#e2e8f0" strokeWidth="2.5" />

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
      <circle cx="60" cy="60" r="4" fill="#bbf7d0" opacity="0.85" />
    </svg>
  );
}
