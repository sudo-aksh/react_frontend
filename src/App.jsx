import { useCallback, useRef, useState } from "react";
import { Compass, Gamepad2, Gift, Home, ShoppingBag, Volume2, VolumeX } from "lucide-react";
import { ConfettiCanvas } from "./components/ConfettiCanvas";
import { SplashGate } from "./components/SplashGate";
import { HubTab } from "./components/HubTab";
import { WorldsTab } from "./components/WorldsTab";
import { PlayTab } from "./components/PlayTab";
import { ShopTab } from "./components/ShopTab";
import { GiftVaultTab } from "./components/GiftVaultTab";
import { VIRAT_AVATAR } from "./data/viratPhotos";
import { soundFx } from "./utils/soundFx";

const TABS = [
  { id: "hub", label: "Hub", Icon: Home },
  { id: "worlds", label: "Worlds", Icon: Compass },
  { id: "play", label: "Play", Icon: Gamepad2 },
  { id: "shop", label: "Shop", Icon: ShoppingBag },
  { id: "gift", label: "Gift", Icon: Gift }
];

export default function App() {
  const confettiRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [theme, setTheme] = useState("bear"); // "bear" | "minecraft"
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState("hub");
  const [sfxOn, setSfxOn] = useState(true);
  const [coins, setCoins] = useState(35);
  const [coinPop, setCoinPop] = useState(false);

  // Per-theme world & cosmetic progress
  const [bearRescued, setBearRescued] = useState(() => new Set());
  const [bearHits, setBearHits] = useState({});
  const [mcRescued, setMcRescued] = useState(() => new Set());
  const [mcHits, setMcHits] = useState({});

  const [pinataBroken, setPinataBroken] = useState(false);

  const [unlockedBearHats, setUnlockedBearHats] = useState(() => new Set(["party"]));
  const [bearHat, setBearHat] = useState("party");
  const [unlockedBearSkins, setUnlockedBearSkins] = useState(() => new Set(["classic"]));
  const [bearSkin, setBearSkin] = useState("classic");

  const [unlockedMcHats, setUnlockedMcHats] = useState(() => new Set(["none", "diamond"]));
  const [mcHat, setMcHat] = useState("diamond");
  const [unlockedMcSkins, setUnlockedMcSkins] = useState(() => new Set(["steve"]));
  const [mcSkin, setMcSkin] = useState("steve");

  const [chestOpened, setChestOpened] = useState(false);
  const [toast, setToast] = useState("");

  const isMc = theme === "minecraft";
  const rescuedWorlds = isMc ? mcRescued : bearRescued;
  const worldHits = isMc ? mcHits : bearHits;

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(""), 2700);
  }, []);

  const awardCoins = useCallback((amount) => {
    setCoins((prev) => prev + amount);
    setCoinPop(true);
    setTimeout(() => setCoinPop(false), 320);
  }, []);

  const triggerBurst = useCallback((x, y, count = 40) => {
    confettiRef.current?.burst(x, y, count);
  }, []);

  const triggerFireworks = useCallback(() => {
    confettiRef.current?.fireworks();
  }, []);

  const handleStart = () => {
    soundFx.unlock();
    soundFx.fanfare();
    setStarted(true);
    setTimeout(() => confettiRef.current?.fireworks(), 100);
  };

  const handleSwitchTheme = () => {
    const next = isMc ? "bear" : "minecraft";
    setTheme(next);
    if (next === "minecraft") soundFx.blockBreak();
    else soundFx.coin();
    showToast(next === "minecraft" ? "⛏️ Switched to Minecraft Mode!" : "🐻 Switched to Super Bear Mode!");
  };

  const handleToggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    soundFx.setEnabled(next);
    if (next) soundFx.coin();
  };

  const handleNavigate = (tabId) => {
    soundFx.tap();
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleHitWorld = (world) => {
    const setHits = isMc ? setMcHits : setBearHits;
    const setRescued = isMc ? setMcRescued : setBearRescued;

    if (rescuedWorlds.has(world.id)) return;
    const prevHits = worldHits[world.id] || 0;
    const nextHits = prevHits + 1;

    setHits((prev) => ({ ...prev, [world.id]: nextHits }));

    if (nextHits >= world.tapsNeeded) {
      const nextSet = new Set(rescuedWorlds);
      nextSet.add(world.id);
      setRescued(nextSet);
      awardCoins(world.reward);

      if (nextSet.size === 5) {
        soundFx.fanfare();
        triggerFireworks();
        showToast("🏆 ALL 5 CLEARED! Open Big Bro's Gift Vault!");
      } else {
        showToast(`${world.bearEmoji} Cleared ${world.shortName}! +${world.reward} Coins!`);
      }
    }
  };

  const handleSelectHat = (hat, e) => {
    const unlocked = isMc ? unlockedMcHats : unlockedBearHats;
    const setUnlocked = isMc ? setUnlockedMcHats : setUnlockedBearHats;
    const setEquipped = isMc ? setMcHat : setBearHat;

    if (unlocked.has(hat.id)) {
      soundFx.coin();
      setEquipped(hat.id);
      showToast(`${hat.emoji} Equipped ${hat.name}!`);
      return;
    }
    if (coins >= hat.price) {
      setCoins((c) => c - hat.price);
      setUnlocked((prev) => new Set(prev).add(hat.id));
      setEquipped(hat.id);
      soundFx.rescue();
      const rect = e.currentTarget.getBoundingClientRect();
      triggerBurst(rect.left + rect.width / 2, rect.top, 35);
      showToast(`✨ Unlocked & equipped ${hat.name}!`);
    } else {
      soundFx.hurt();
      showToast(`Need ${hat.price - coins} more coins!`);
    }
  };

  const handleSelectSkin = (skin, e) => {
    const unlocked = isMc ? unlockedMcSkins : unlockedBearSkins;
    const setUnlocked = isMc ? setUnlockedMcSkins : setUnlockedBearSkins;
    const setEquipped = isMc ? setMcSkin : setBearSkin;

    if (unlocked.has(skin.id)) {
      soundFx.coin();
      setEquipped(skin.id);
      showToast(`${skin.emoji} Equipped ${skin.name}!`);
      return;
    }
    if (coins >= skin.price) {
      setCoins((c) => c - skin.price);
      setUnlocked((prev) => new Set(prev).add(skin.id));
      setEquipped(skin.id);
      soundFx.rescue();
      const rect = e.currentTarget.getBoundingClientRect();
      triggerBurst(rect.left + rect.width / 2, rect.top, 35);
      showToast(`✨ Unlocked & equipped ${skin.name}!`);
    } else {
      soundFx.hurt();
      showToast(`Need ${skin.price - coins} more coins!`);
    }
  };

  const handleOpenChest = () => {
    setChestOpened(true);
    awardCoins(100);
    soundFx.fanfare();
    triggerFireworks();
    showToast("🎁 Surprise Unlocked! +100 Birthday Coins!");
  };

  return (
    <div className={`app-shell theme-${theme}`}>
      <ConfettiCanvas ref={confettiRef} theme={theme} />

      {!started ? (
        <SplashGate theme={theme} onSelectTheme={setTheme} onStart={handleStart} />
      ) : (
        <>
          {/* Sticky Top Mobile Game HUD */}
          <header className="game-hud">
            <div className="hud-left">
              <div className="hud-badge">
                <img className="hud-avatar" src={VIRAT_AVATAR} alt="Virat" />
                <span>VIRAT • LVL 13</span>
              </div>
              <button
                type="button"
                className="hud-theme-btn"
                onClick={handleSwitchTheme}
                title="Switch Theme (Super Bear / Minecraft)"
              >
                {isMc ? "🐻 Bear" : "⛏️ MC"}
              </button>
            </div>

            <div className="hud-stats">
              <div className={`hud-stat ${coinPop ? "pop" : ""}`} title="Coins">
                <span className="coin-dot" aria-hidden="true" />
                <span>{coins}</span>
              </div>
              <div className="hud-stat" title="Worlds Cleared">
                <span aria-hidden="true">{isMc ? "💎" : "🍯"}</span>
                <span>{rescuedWorlds.size}/5</span>
              </div>
              <button
                type="button"
                className={`hud-sfx-btn ${sfxOn ? "on" : "off"}`}
                onClick={handleToggleSfx}
                aria-label={sfxOn ? "Mute sound effects" : "Enable sound effects"}
              >
                {sfxOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
            </div>
          </header>

          {/* Active Screen Content */}
          <main className="main-stage">
            {activeTab === "hub" && (
              <HubTab
                theme={theme}
                coins={coins}
                rescuedCount={rescuedWorlds.size}
                equippedHat={isMc ? mcHat : bearHat}
                equippedSkin={isMc ? mcSkin : bearSkin}
                pinataBroken={pinataBroken}
                onBreakPinata={(reward) => {
                  setPinataBroken(true);
                  awardCoins(reward);
                }}
                onAwardCoins={awardCoins}
                onBurst={triggerBurst}
                onNavigate={handleNavigate}
                showToast={showToast}
              />
            )}

            {activeTab === "worlds" && (
              <WorldsTab
                theme={theme}
                rescuedWorlds={rescuedWorlds}
                worldHits={worldHits}
                onHitWorld={handleHitWorld}
                onBurst={triggerBurst}
                onOpenGift={() => handleNavigate("gift")}
              />
            )}

            {activeTab === "play" && (
              <PlayTab
                theme={theme}
                bearHat={bearHat}
                bearSkin={bearSkin}
                mcHat={mcHat}
                mcSkin={mcSkin}
                onAwardCoins={awardCoins}
                onCelebrate={triggerFireworks}
                showToast={showToast}
              />
            )}

            {activeTab === "shop" && (
              <ShopTab
                theme={theme}
                coins={coins}
                unlockedHats={isMc ? unlockedMcHats : unlockedBearHats}
                equippedHat={isMc ? mcHat : bearHat}
                unlockedSkins={isMc ? unlockedMcSkins : unlockedBearSkins}
                equippedSkin={isMc ? mcSkin : bearSkin}
                onSelectHat={handleSelectHat}
                onSelectSkin={handleSelectSkin}
              />
            )}

            {activeTab === "gift" && (
              <GiftVaultTab
                theme={theme}
                rescuedCount={rescuedWorlds.size}
                chestOpened={chestOpened}
                onOpenChest={handleOpenChest}
                onBurst={triggerBurst}
                onFireworks={triggerFireworks}
                showToast={showToast}
              />
            )}
          </main>

          {/* Mobile App Bottom Navigation Dock */}
          <nav className="bottom-dock" aria-label="Game Sections">
            {TABS.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              const showBadge = id === "gift" && rescuedWorlds.size === 5 && !chestOpened;
              return (
                <button
                  key={id}
                  type="button"
                  className={`dock-btn ${isActive ? "active" : ""}`}
                  onClick={() => handleNavigate(id)}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="dock-icon-wrap">
                    <Icon size={21} strokeWidth={2.4} />
                    {showBadge && <span className="dock-dot" aria-hidden="true" />}
                  </span>
                  <span className="dock-label">{label}</span>
                </button>
              );
            })}
          </nav>
        </>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
