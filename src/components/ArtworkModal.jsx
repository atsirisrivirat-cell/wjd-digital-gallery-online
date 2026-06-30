import React, { useMemo } from "react";
import { getStudentById, getClassroomInfo } from "../data/demoData.js";
import { getArtworkTotals } from "../systems/localEngagementStore.js";

export default function ArtworkModal({
  artwork,
  artworkList = [],
  engagement,
  engagements = {},
  onClose,
  onEngageArtwork,
  onOpenArtist,
  onSelectArtwork,
}) {
  if (!artwork) return null;

  const student = getStudentById(artwork.studentId);
  const classroom = getClassroomInfo(artwork.classroomId);
  const totals = getArtworkTotals(artwork, { [artwork.id]: engagement });

  const listInfo = useMemo(() => {
    const list = Array.isArray(artworkList) && artworkList.length ? artworkList : [artwork];
    const index = Math.max(0, list.findIndex((item) => item.id === artwork.id));
    return {
      list,
      index: index === -1 ? 0 : index,
      count: list.length,
    };
  }, [artworkList, artwork]);

  const previousArtwork = listInfo.count > 1
    ? listInfo.list[(listInfo.index - 1 + listInfo.count) % listInfo.count]
    : null;

  const nextArtwork = listInfo.count > 1
    ? listInfo.list[(listInfo.index + 1) % listInfo.count]
    : null;

  function handleVote() {
    onEngageArtwork?.(artwork.id, "vote");
  }

  function handleStar() {
    onEngageArtwork?.(artwork.id, "star");
  }

  function handleGift() {
    onEngageArtwork?.(artwork.id, "gift");
  }

  function handleSelect(nextArtworkItem) {
    if (nextArtworkItem) {
      onSelectArtwork?.(nextArtworkItem);
    }
  }

  const currentEngagement = engagements?.[artwork.id] ?? engagement;

  return (
    <div className="art-modal-backdrop-v2013 art-modal-backdrop-v2014 art-modal-backdrop-v2076 art-modal-backdrop-v2079" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="art-modal-v2013 art-modal-v2014 art-modal-v2076 art-modal-v2078 art-modal-v2079" onClick={(event) => event.stopPropagation()}>
        <button className="art-modal-close-v2013 art-modal-close-v2078" onClick={onClose} aria-label="ปิดหน้าต่าง">×</button>

        {previousArtwork && (
          <button className="modal-nav-btn-v2014 prev" onClick={() => handleSelect(previousArtwork)} aria-label="ผลงานก่อนหน้า">
            ‹
          </button>
        )}

        {nextArtwork && (
          <button className="modal-nav-btn-v2014 next" onClick={() => handleSelect(nextArtwork)} aria-label="ผลงานถัดไป">
            ›
          </button>
        )}

        <div className="art-modal-image-v2013 art-modal-image-v2014 art-modal-image-v2079">
          {artwork.imageDataUrl ? (
            <img src={artwork.imageDataUrl} alt={artwork.title} />
          ) : (
            <div className="art-modal-emoji-v2013">{artwork.emoji}</div>
          )}

          <div className="modal-image-caption-v2014 modal-image-caption-v2079">
            <span>{listInfo.index + 1} / {listInfo.count}</span>
            <strong>{artwork.title}</strong>
          </div>
        </div>

        <aside className="art-modal-info-v2013 art-modal-info-v2014 art-modal-info-v2076 art-modal-info-v2079">
          <div className="modal-topline-v2014 modal-topline-v2076 modal-topline-v2079">
            <span className="modal-room-badge-v2013 modal-room-badge-v2079">{classroom.label}</span>
            <span className="modal-type-badge-v2014 modal-type-badge-v2079">{artwork.sourceType === "local" || artwork.isLocal ? "อัปโหลดใหม่" : "ผลงาน Demo"}</span>
          </div>

          <h2>{artwork.title}</h2>
          <p className="modal-artist-v2013 modal-artist-v2079">โดย {student.artistName}</p>
          <p className="modal-technique-v2013 modal-technique-v2079">เทคนิค: {artwork.technique}</p>
          {artwork.description && <p className="modal-description-v2013 modal-description-v2079">แนวคิด: {artwork.description}</p>}

          <div className="modal-divider-v2013" />

          <div className="modal-score-grid-v2014 modal-score-grid-v2076 modal-score-grid-v2079">
            <article><span>💗</span><strong>{totals.votes}</strong><small>โหวต</small></article>
            <article><span>⭐</span><strong>{currentEngagement?.stars ?? 0}</strong><small>ดาวส่วนตัว</small></article>
            <article><span>🎁</span><strong>{totals.gifts}</strong><small>ของขวัญ</small></article>
          </div>

          <div className="modal-vote-box-v2013 modal-vote-box-v2014 modal-vote-box-v2076 modal-vote-box-v2079">
            <div>
              <strong>💗 {totals.votes} โหวต</strong>
              <small>คะแนนชื่นชมจากเพื่อน</small>
            </div>
            <button onClick={handleVote}>💗 โหวตชื่นชมผลงานนี้</button>
            <small className="modal-note-v2013">1 โหวต = 1 แต้มกิจกรรมของงาน เวอร์ชันนี้ยังเป็น Demo ในเครื่อง</small>
          </div>

          <div className="modal-action-row-v2014 modal-action-row-v2076 modal-action-row-v2079">
            <button onClick={handleStar}>⭐ ให้ดาว</button>
            <button onClick={handleGift}>🎁 ให้ของขวัญ</button>
          </div>

          <div className="modal-star-box-v2013 modal-star-box-v2014 modal-star-box-v2076 modal-star-box-v2079">
            <h3>ให้ดาวเพื่อบันทึกความชอบส่วนตัว</h3>
            <div>
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={handleStar} aria-label={`ให้ดาว ${star}`}>
                  ★
                </button>
              ))}
            </div>
            <small>ดาวเป็นความชอบส่วนตัว ส่วนผลโหวตจะนับจากการโหวตชื่นชม</small>
          </div>

          <button className="modal-open-artist-v2013 modal-open-artist-v2076 modal-open-artist-v2078 modal-open-artist-v2079" onClick={() => onOpenArtist?.(artwork.studentId)}>
            ไปที่ห้องศิลปิน
          </button>
        </aside>
      </div>
    </div>
  );
}
