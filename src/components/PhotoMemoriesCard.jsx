import { useState } from "react";
import { Camera, Sparkles, X } from "lucide-react";
import { VIRAT_PHOTOS } from "../data/viratPhotos";
import { soundFx } from "../utils/soundFx";

export function PhotoMemoriesCard({ compact = false, onBurst, showToast }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const handleOpenPhoto = (photo, e) => {
    soundFx.coin();
    if (onBurst) {
      const rect = e.currentTarget.getBoundingClientRect();
      onBurst(rect.left + rect.width / 2, rect.top + 30, 20);
    }
    setSelectedPhoto(photo);
  };

  const handleCelebratePhoto = (e) => {
    soundFx.fanfare();
    if (onBurst) {
      const rect = e.currentTarget.getBoundingClientRect();
      onBurst(rect.left + rect.width / 2, rect.top, 45);
    }
    if (showToast) {
      showToast("📸 Happy 13th Birthday, Virat! Star of the Adventure!");
    }
  };

  return (
    <>
      <section
        className={`memories-card ${compact ? "compact" : ""}`}
        aria-label="Virat's Birthday Photo Memories"
      >
        <div className="memories-head">
          <span className="section-tag">
            <Camera size={14} /> {compact ? "MEMORY SNAPSHOTS" : "HERO PHOTO ALBUM"}
          </span>
          {!compact && (
            <span className="memories-hint">Tap any photo!</span>
          )}
        </div>

        {!compact && (
          <>
            <h3 className="memories-title">📸 Star of the Quest: Virat!</h3>
            <p className="memories-sub">
              The Level 13 Birthday Hero in action — tap any card to zoom in!
            </p>
          </>
        )}

        <div className="memories-grid">
          {VIRAT_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              className="memory-tile"
              onClick={(e) => handleOpenPhoto(photo, e)}
              aria-label={`View photo: ${photo.title}`}
            >
              <div className="memory-frame">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <span className="memory-badge">{photo.badge}</span>
              </div>
              <span className="memory-caption">{photo.title}</span>
            </button>
          ))}
        </div>
      </section>

      {selectedPhoto && (
        <div
          className="photo-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div className="photo-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="photo-modal-close"
              onClick={() => {
                soundFx.tap();
                setSelectedPhoto(null);
              }}
              aria-label="Close photo"
            >
              <X size={20} />
            </button>

            <div className="photo-modal-frame">
              <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
            </div>

            <div className="photo-modal-meta">
              <span className="section-tag">{selectedPhoto.badge}</span>
              <h4>{selectedPhoto.title}</h4>
              <p>{selectedPhoto.caption}</p>
            </div>

            <div className="photo-modal-actions">
              <button
                type="button"
                className="btn-3d btn-gold btn-sm"
                onClick={handleCelebratePhoto}
              >
                <Sparkles size={16} /> Cheer for Virat!
              </button>
              <button
                type="button"
                className="btn-3d btn-blue btn-sm"
                onClick={() => {
                  soundFx.tap();
                  setSelectedPhoto(null);
                }}
              >
                Back to Quest
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
