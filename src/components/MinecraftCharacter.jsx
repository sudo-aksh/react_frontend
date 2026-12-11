import { MC_SKINS } from "../data/gameData";

function MinecraftHelmet({ hatId }) {
  if (hatId === "none") return null;

  if (hatId === "leather") {
    return (
      <g>
        <polygon points="110,8 78,50 142,50" fill="#ef4444" stroke="#18181b" strokeWidth="4" />
        <rect x="78" y="38" width="64" height="10" fill="#facc15" stroke="#18181b" strokeWidth="3" />
        <rect x="104" y="4" width="12" height="12" fill="#22d3ee" stroke="#18181b" strokeWidth="3" />
      </g>
    );
  }

  if (hatId === "gold") {
    return (
      <g>
        <rect x="64" y="36" width="92" height="18" fill="#facc15" stroke="#18181b" strokeWidth="4" />
        <rect x="64" y="20" width="18" height="18" fill="#facc15" stroke="#18181b" strokeWidth="4" />
        <rect x="101" y="16" width="18" height="22" fill="#facc15" stroke="#18181b" strokeWidth="4" />
        <rect x="138" y="20" width="18" height="18" fill="#facc15" stroke="#18181b" strokeWidth="4" />
        <rect x="105" y="40" width="10" height="10" fill="#22d3ee" />
      </g>
    );
  }

  const palette =
    hatId === "diamond"
      ? { main: "#22d3ee", shade: "#0891b2" }
      : hatId === "netherite"
      ? { main: "#52525b", shade: "#27272a" }
      : { main: "#cbd5e1", shade: "#64748b" };

  return (
    <g>
      <rect x="62" y="34" width="96" height="30" fill={palette.main} stroke="#18181b" strokeWidth="4" />
      <rect x="62" y="34" width="96" height="10" fill={palette.shade} opacity="0.55" />
      <rect x="102" y="54" width="16" height="18" fill={palette.main} stroke="#18181b" strokeWidth="3" />
    </g>
  );
}

export function MinecraftCharacter({ hatId = "diamond", skinId = "steve", size = 190, emote = "idle" }) {
  const skin = MC_SKINS.find((s) => s.id === skinId) || MC_SKINS[0];
  const height = Math.round((size * 260) / 220);

  return (
    <svg
      className={`baaren-svg emote-${emote}`}
      viewBox="0 0 220 260"
      width={size}
      height={height}
      aria-hidden="true"
    >
      {/* Square Pixel Shadow */}
      <rect x="48" y="232" width="124" height="14" fill="rgba(0, 0, 0, 0.25)" />

      {/* Blocky Legs */}
      <rect x="72" y="176" width="36" height="60" fill={skin.pants} stroke="#18181b" strokeWidth="4" />
      <rect x="112" y="176" width="36" height="60" fill={skin.pants} stroke="#18181b" strokeWidth="4" />

      {/* Left Arm */}
      <rect x="38" y="114" width="30" height="68" fill={skin.shirt} stroke="#18181b" strokeWidth="4" />
      <rect x="38" y="156" width="30" height="26" fill={skin.skin} stroke="#18181b" strokeWidth="4" />

      {/* Right Arm + Pixel Diamond Pickaxe */}
      <rect x="152" y="114" width="30" height="68" fill={skin.shirt} stroke="#18181b" strokeWidth="4" />
      <rect x="152" y="156" width="30" height="26" fill={skin.skin} stroke="#18181b" strokeWidth="4" />
      <g transform="translate(174, 96) rotate(22)">
        <rect x="10" y="14" width="10" height="58" fill="#78350f" stroke="#18181b" strokeWidth="3" />
        <rect x="-8" y="4" width="46" height="12" fill="#22d3ee" stroke="#18181b" strokeWidth="3" />
        <rect x="-12" y="14" width="12" height="12" fill="#06b6d4" stroke="#18181b" strokeWidth="3" />
        <rect x="30" y="14" width="12" height="12" fill="#06b6d4" stroke="#18181b" strokeWidth="3" />
      </g>

      {/* Torso */}
      <rect x="70" y="112" width="80" height="66" fill={skin.shirt} stroke="#18181b" strokeWidth="4" />
      <rect x="70" y="112" width="80" height="16" fill={skin.shirtShade} />

      {/* Square Head */}
      <rect x="66" y="40" width="88" height="72" fill={skin.skin} stroke="#18181b" strokeWidth="4" />
      {/* Pixel Hair */}
      <rect x="66" y="40" width="88" height="18" fill={skin.hair} stroke="#18181b" strokeWidth="3" />
      <rect x="66" y="54" width="12" height="14" fill={skin.hair} />
      <rect x="142" y="54" width="12" height="14" fill={skin.hair} />

      {/* Pixel Eyes */}
      <rect x="78" y="72" width="16" height="10" fill="#ffffff" />
      <rect x="86" y="72" width="8" height="10" fill={skin.eye} />
      <rect x="126" y="72" width="16" height="10" fill="#ffffff" />
      <rect x="126" y="72" width="8" height="10" fill={skin.eye} />

      {/* Nose & Smile */}
      <rect x="102" y="84" width="16" height="8" fill="#b98456" />
      <rect x="96" y="96" width="28" height="6" fill="#5c3310" />

      <MinecraftHelmet hatId={hatId} />
    </svg>
  );
}

export function MinecraftBuddySprite({ size = 82 }) {
  const height = Math.round((size * 116) / 110);
  return (
    <svg className="shicka-svg" viewBox="0 0 110 116" width={size} height={height} aria-hidden="true">
      {/* Friendly Pixel Bee */}
      <rect x="28" y="20" width="24" height="18" fill="#e0f2fe" stroke="#18181b" strokeWidth="3" />
      <rect x="58" y="20" width="24" height="18" fill="#e0f2fe" stroke="#18181b" strokeWidth="3" />
      <rect x="24" y="38" width="62" height="46" fill="#facc15" stroke="#18181b" strokeWidth="4" />
      <rect x="44" y="38" width="12" height="46" fill="#27272a" />
      <rect x="68" y="38" width="12" height="46" fill="#27272a" />
      {/* Cute Bee Eyes */}
      <rect x="28" y="52" width="10" height="12" fill="#18181b" />
      <rect x="30" y="54" width="4" height="4" fill="#38bdf8" />
    </svg>
  );
}
