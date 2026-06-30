import React, { useState } from "react";
import { canDeleteArtwork } from "../systems/localArtworkStore.js";
import { getArtworkTotals } from "../systems/localEngagementStore.js";
import ArtworkModal from "./ArtworkModal.jsx";

export default function ArtworkCard({
  artwork,
  artworkList = [],
  onOpenArtist,
  currentUser,
  engagement,
  engagements = {},
  onEngageArtwork,
  onDeleteArtwork,
}) {
  const [modalArtwork, setModalArtwork] = useState(null);
  const canDelete = canDeleteArtwork({ artwork, currentUser });
  const totals = getArtworkTotals(artwork, { [artwork.id]: engagement });

  function handleEngage(type) {
    onEngageArtwork?.(artwork.id, type);
  }

  const modalList = artworkList.length ? artworkList : [artwork];

  return (
    <>
      <article className={artwork.isLocal ? "art-card art-card-v20571 local-art-card-v205" : "art-card art-card-v20571"}>
        <button className="art-preview art-preview-v20571" onClick={() => setModalArtwork(artwork)}>
          {artwork.imageDataUrl ? (
            <img src={artwork.imageDataUrl} alt={artwork.title} className="art-image-v205" />
          ) : (
            <span>{artwork.emoji}</span>
          )}
        </button>

        <div className="art-meta art-meta-v20571">
          <strong>{artwork.title}</strong>
          <small>{artwork.technique}</small>
          {artwork.description && <p className="art-description-v205">{artwork.description}</p>}

          <div className="art-score">
            <span>⭐ {totals.stars}</span>
            <span>🗳️ {totals.votes}</span>
            <span>🎁 {totals.gifts}</span>
          </div>

          {onEngageArtwork && (
            <div className="engage-actions-v206">
              <button type="button" onClick={() => handleEngage("star")}>⭐ ให้ดาว</button>
              <button type="button" onClick={() => handleEngage("vote")}>🗳️ โหวต</button>
              <button type="button" onClick={() => handleEngage("gift")}>🎁 ของขวัญ</button>
            </div>
          )}

          <button className="open-art-modal-v2013" type="button" onClick={() => setModalArtwork(artwork)}>
            ขยายดูผลงาน
          </button>

          {totals.bonusPoints > 0 && (
            <div className="bonus-points-v206">💎 แต้มกิจกรรม +{totals.bonusPoints}</div>
          )}

          {artwork.isLocal && (
            <div className="local-art-actions-v205">
              <span>อัปโหลดในเครื่องนี้</span>
              {canDelete && (
                <button type="button" onClick={() => onDeleteArtwork?.(artwork.id)}>
                  ลบผลงาน
                </button>
              )}
            </div>
          )}
        </div>
      </article>

      {modalArtwork && (
        <ArtworkModal
          artwork={modalArtwork}
          artworkList={modalList}
          engagement={engagements[modalArtwork.id] ?? (modalArtwork.id === artwork.id ? engagement : undefined)}
          engagements={engagements}
          onClose={() => setModalArtwork(null)}
          onEngageArtwork={onEngageArtwork}
          onSelectArtwork={setModalArtwork}
          onOpenArtist={(studentId) => {
            setModalArtwork(null);
            onOpenArtist?.(studentId);
          }}
        />
      )}
    </>
  );
}
