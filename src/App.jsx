import { useCallback, useRef, useState } from "react";
import { Compass, Gamepad2, Gift, Home, ShoppingBag, Volume2, VolumeX } from "lucide-react";
import { ConfettiCanvas } from "./components/ConfettiCanvas";
import { SplashGate } from "./components/SplashGate";
import { HubTab } from "./components/HubTab";
import { WorldsTab } from "./components/WorldsTab";
import { CoinDashGame } from "./components/CoinDashGame";
import { ShopTab } from "./components/ShopTab";
import { GiftVaultTab } from "./components/GiftVaultTab";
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

  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState("hub");
  const [sfxOn, setSfxOn] = useState(true);
  const [coins, setCoins] = useState(30);
  const [coinPop, setCoinPop] = useState(false);
  const [rescuedWorlds, setRescuedWorlds] = useState(() => new Set());
  const [worldHits, setWorldHits] = useState({});
  const [pinataBroken, setPinataBroken] = useState(false);
  const [unlockedHats, setUnlockedHats] = useState(() => new Set(["party"]));
  const [equippedHat, setEquippedHat] = useState("party");
  const [unlockedSkins, setUnlockedSkins] = useState(() => new Set(["classic"]));
  const [equippedSkin, setEquippedSkin] = useState("classic");
  const [chestOpened, setChestOpened] = useState(false);
  const [toast, setToast] = useState("");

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
    setTimeout(() => {
      confettiRef.current?.fireworks();
    }, 100);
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
    if (rescuedWorlds.has(world.id)) return;
    const prevHits = worldHits[world.id] || 0;
    const nextHits = prevHits + 1;

    setWorldHits((prev) => ({ ...prev, [world.id]: nextHits }));

    if (nextHits >= world.tapsNeeded) {
      const nextSet = new Set(rescuedWorlds);
      nextSet.add(world.id);
      setRescuedWorlds(nextSet);
      awardCoins(world.reward);

      if (nextSet.size === 5) {
        soundFx.fanfare();
        triggerFireworks();
        showToast("🏆 ALL 5 WORLDS SAVED! Open the Gift tab!");
      } else {
        showToast(`🐻 Rescued ${world.bearName}! +${world.reward} Coins!`);
      }
    }
  };

  const handleSelectHat = (hat, e) => {
    if (unlockedHats.has(hat.id)) {
      soundFx.coin();
      setEquippedHat(hat.id);
      showToast(`🎩 Equipped ${hat.name}!`);
      return;
    }
    if (coins >= hat.price) {
      setCoins((c) => c - hat.price);
      setUnlockedHats((prev) => new Set(prev).add(hat.id));
      setEquippedHat(hat.id);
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
    if (unlockedSkins.has(skin.id)) {
      soundFx.coin();
      setEquippedSkin(skin.id);
      showToast(`🧣 Equipped ${skin.name}!`);
      return;
    }
    if (coins >= skin.price) {
      setCoins((c) => c - skin.price);
      setUnlockedSkins((prev) => new Set(prev).add(skin.id));
      setEquippedSkin(skin.id);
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
    <div className="app-shell">
      <ConfettiCanvas ref={confettiRef} />

      {!started ? (
        <SplashGate onStart={handleStart} />
      ) : (
        <>
          {/* Sticky Top Mobile Game HUD */}
          <header className="game-hud">
            <div className="hud-badge">
              <span aria-hidden="true">🐻</span>
              <span>VIRAT • LVL 13</span>
            </div>

            <div className="hud-stats">
              <div className={`hud-stat ${coinPop ? "pop" : ""}`} title="Golden Coins">
                <span className="coin-dot" aria-hidden="true" />
                <span>{coins}</span>
              </div>
              <div className="hud-stat" title="Worlds Rescued">
                <span aria-hidden="true">🍯</span>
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
                coins={coins}
                rescuedCount={rescuedWorlds.size}
                equippedHat={equippedHat}
                equippedSkin={equippedSkin}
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
                rescuedWorlds={rescuedWorlds}
                worldHits={worldHits}
                onHitWorld={handleHitWorld}
                onBurst={triggerBurst}
                onOpenGift={() => handleNavigate("gift")}
              />
            )}

            {activeTab === "play" && (
              <CoinDashGame
                equippedHat={equippedHat}
                equippedSkin={equippedSkin}
                onAwardCoins={awardCoins}
                onCelebrate={triggerFireworks}
                showToast={showToast}
              />
            )}

            {activeTab === "shop" && (
              <ShopTab
                coins={coins}
                unlockedHats={unlockedHats}
                equippedHat={equippedHat}
                unlockedSkins={unlockedSkins}
                equippedSkin={equippedSkin}
                onSelectHat={handleSelectHat}
                onSelectSkin={handleSelectSkin}
              />
            )}

            {activeTab === "gift" && (
              <GiftVaultTab
                rescuedCount={rescuedWorlds.size}
                chestOpened={chestOpened}
                onOpenChest={handleOpenChest}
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
