import { useEffect, useState } from "react";
import { Clock, Sparkles } from "lucide-react";
import { VIRAT_AVATAR } from "../data/viratPhotos";

const DOB = new Date(2013, 11, 11, 0, 0, 0); // 11/12/2013 (DD/MM/YYYY)

function computeTimeStats(now) {
  const diffMs = Math.max(0, now.getTime() - DOB.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);
  const totalWeeks = Math.floor(totalDays / 7);

  let years = now.getFullYear() - DOB.getFullYear();
  const hasHadBirthdayThisYear =
    now.getMonth() > DOB.getMonth() ||
    (now.getMonth() === DOB.getMonth() && now.getDate() >= DOB.getDate());
  if (!hasHadBirthdayThisYear) years -= 1;

  let months = (now.getFullYear() - DOB.getFullYear()) * 12 + (now.getMonth() - DOB.getMonth());
  if (now.getDate() < DOB.getDate()) months -= 1;

  const isBirthdayToday = now.getMonth() === DOB.getMonth() && now.getDate() === DOB.getDate();

  let nextBdayYear = now.getFullYear();
  if (hasHadBirthdayThisYear) {
    nextBdayYear += 1;
  }
  const nextBday = new Date(nextBdayYear, DOB.getMonth(), DOB.getDate(), 0, 0, 0);
  const toNextMs = Math.max(0, nextBday.getTime() - now.getTime());
  const nextDays = Math.floor(toNextMs / (1000 * 60 * 60 * 24));
  const nextHours = Math.floor((toNextMs / (1000 * 60 * 60)) % 24);
  const nextMins = Math.floor((toNextMs / (1000 * 60)) % 60);
  const nextSecs = Math.floor((toNextMs / 1000) % 60);

  const fullMoons = Math.floor(totalDays / 29.53059);
  const seasons = Math.floor(months / 3);

  return {
    years,
    months,
    totalWeeks,
    totalDays,
    totalHours,
    totalMinutes,
    totalSeconds,
    fullMoons,
    seasons,
    isBirthdayToday,
    nextLevel: years + 1,
    nextDays,
    nextHours,
    nextMins,
    nextSecs
  };
}

export function TimeStatsCard({ compact = false }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const stats = computeTimeStats(now);

  return (
    <section className={`chronicle-card ${compact ? "compact" : ""}`} aria-label="Virat Birthday Time Chronicle">
      <div className="chronicle-top">
        <span className="section-tag">
          <Clock size={14} /> HERO CHRONICLE • DOB: 11/12/2013
        </span>
        <span className="level-chip">
          <Sparkles size={13} /> LVL {stats.years} UNLOCKED!
        </span>
      </div>

      <div className="chronicle-hero-row">
        {!compact && (
          <div className="chronicle-avatar">
            <img src={VIRAT_AVATAR} alt="Virat portrait" />
          </div>
        )}
        <div>
          <h3 className="chronicle-heading">
            {stats.isBirthdayToday
              ? `🎉 HAPPY LEVEL ${stats.years} BIRTHDAY, VIRAT!!`
              : `⏳ VIRAT'S ADVENTURE CLOCK (LVL ${stats.years})`}
          </h3>
          <p className="chronicle-sub">
            Born <strong>Wednesday, 11 Dec 2013</strong> • Live time on Earth:
          </p>
        </div>
      </div>

      {/* Primary Live Ticking Counters */}
      <div className="live-time-grid">
        <div className="time-box tb-gold">
          <strong className="time-val">{stats.totalDays.toLocaleString()}</strong>
          <span className="time-lbl">Total Days</span>
        </div>
        <div className="time-box tb-sky">
          <strong className="time-val">{stats.totalHours.toLocaleString()}</strong>
          <span className="time-lbl">Total Hours</span>
        </div>
        <div className="time-box tb-pink">
          <strong className="time-val">{stats.totalMinutes.toLocaleString()}</strong>
          <span className="time-lbl">Total Minutes</span>
        </div>
        <div className="time-box tb-purple">
          <strong className="time-val">{stats.totalSeconds.toLocaleString()}</strong>
          <span className="time-lbl">Total Seconds</span>
        </div>
      </div>

      {/* Extra Time Lore */}
      {!compact && (
        <div className="extra-time-grid">
          <div className="extra-stat">
            <span>📅 Weeks Lived</span>
            <strong>{stats.totalWeeks.toLocaleString()}</strong>
          </div>
          <div className="extra-stat">
            <span>🗓️ Months Lived</span>
            <strong>{stats.months.toLocaleString()}</strong>
          </div>
          <div className="extra-stat">
            <span>🌅 Sunrises Seen</span>
            <strong>{stats.totalDays.toLocaleString()}+</strong>
          </div>
          <div className="extra-stat">
            <span>🌕 Full Moons</span>
            <strong>~{stats.fullMoons}</strong>
          </div>
          <div className="extra-stat">
            <span>🍂 Seasons Cleared</span>
            <strong>{stats.seasons}</strong>
          </div>
          <div className="extra-stat">
            <span>♐ Anime Star Sign</span>
            <strong>Sagittarius</strong>
          </div>
        </div>
      )}

      {/* Next Birthday / Level Countdown */}
      <div className="next-lvl-bar">
        <span>🚀 Countdown to LVL {stats.nextLevel} (11/12/{String(DOB.getFullYear() + stats.nextLevel).slice(-2)}):</span>
        <strong>
          {stats.nextDays}d : {String(stats.nextHours).padStart(2, "0")}h : {String(stats.nextMins).padStart(2, "0")}m :{" "}
          {String(stats.nextSecs).padStart(2, "0")}s
        </strong>
      </div>
    </section>
  );
}
