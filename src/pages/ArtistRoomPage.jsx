import React, { useMemo, useState } from "react";
import {
  badgeList,
  giftItems,
  getArtistStats,
  getArtworksByStudent,
  getClassroomInfo,
  getStudentById,
  portfolioRules,
  shopItems,
  badgeCatalog,
} from "../data/demoData.js";
import ArtworkCard from "../components/ArtworkCard.jsx";
import ArtworkModal from "../components/ArtworkModal.jsx";
import ArtistRoomScene from "../components/ArtistRoomScene.jsx";
import { getEarnedBadgeIds } from "../systems/localMissionStore.js";
import { getActiveRoomItems } from "../systems/localRoomStyleStore.js";
import AvatarView from "../components/AvatarView.jsx";
import { getStudentAvatar, presetAvatars } from "../systems/localAvatarStore.js";

function getEngagement(engagements, artworkId) {
  return engagements?.[artworkId] ?? { votes: 0, stars: 0, gifts: 0, points: 0 };
}

function getArtworkScore(artwork, engagements) {
  const extra = getEngagement(engagements, artwork.id);
  return (
    Number(artwork.stars ?? 0) * 18 +
    Number(artwork.votes ?? 0) * 1.4 +
    Number(artwork.gifts ?? 0) * 4 +
    Number(extra.stars ?? 0) * 18 +
    Number(extra.votes ?? 0) * 1.4 +
    Number(extra.gifts ?? 0) * 4
  );
}

export default function ArtistRoomPage({
  studentId,
  onNavigate,
  localArtworks = [],
  currentUser,
  managedStudent,
  engagements = {},
  shopState,
  missionState,
  roomStyle,
  avatarState = {},
  onSetStudentAvatar,
  onClearStudentAvatar,
  onEngageArtwork,
  onDeleteArtwork,
}) {
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [showcaseMode, setShowcaseMode] = useState(false);
  const [avatarMessage, setAvatarMessage] = useState("");
  const [avatarError, setAvatarError] = useState("");
  const [avatarPickerOpen, setAvatarPickerOpen] = useState(false);
  const student = { ...getStudentById(studentId), ...(managedStudent ?? {}) };
  const displayAvatar = getStudentAvatar(student, avatarState);
  const studentForScene = { ...student, avatar: displayAvatar };
  const info = getClassroomInfo(student.classroomId);
  const localMyArtworks = localArtworks.filter((artwork) => artwork.studentId === student.id);
  const myArtworks = [...localMyArtworks, ...getArtworksByStudent(student.id)];
  const roomSceneArtworks = localMyArtworks.length ? localMyArtworks : myArtworks;
  const stats = getArtistStats(student.id);
  const ownedItems = shopItems.filter((item) => (shopState?.purchased ?? []).includes(item.id));
  const activeRoomItems = getActiveRoomItems(shopItems, roomStyle);
  const earnedBadgeIds = new Set(getEarnedBadgeIds(missionState));
  const earnedMissionBadges = badgeCatalog.filter((badge) => earnedBadgeIds.has(badge.id));
  const topArtworks = useMemo(() => (
    [...myArtworks].sort((a, b) => getArtworkScore(b, engagements) - getArtworkScore(a, engagements)).slice(0, 3)
  ), [myArtworks, engagements]);

  function chooseAvatar(avatarImage) {
    onSetStudentAvatar?.(student.id, avatarImage);
    setAvatarMessage("เปลี่ยน Avatar แล้ว");
  }

  function resetAvatar() {
    onClearStudentAvatar?.(student.id);
    setAvatarMessage("กลับไปใช้ Avatar เดิมแล้ว");
    setAvatarError("");
  }

  function handleCustomAvatarUpload(event) {
    const file = event.target.files?.[0];
    setAvatarError("");
    setAvatarMessage("");

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setAvatarError("รองรับเฉพาะไฟล์รูปภาพเท่านั้น");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setAvatarError("ไฟล์ใหญ่เกินไป แนะนำไม่เกิน 1.5 MB สำหรับ Demo");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onSetStudentAvatar?.(student.id, String(reader.result));
      setAvatarMessage("อัปโหลด Avatar ของตนเองแล้ว");
    };
    reader.readAsDataURL(file);
  }

  return (
    <main className={`page artist-room-page-v204 artist-room-page-v2051 artist-room-page-v2060 artist-room-page-v2067 ${showcaseMode ? "showcase-on-v2051" : ""}`}>
      <section className="artist-hero-v204 artist-hero-v2051 artist-hero-v2060">
        <div className="breadcrumb-v202 artist-breadcrumb-v2051">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <button onClick={() => onNavigate({ page: "grade", gradeId: info.gradeId })}>{info.label.split("/")[0]}</button>
          <span>›</span>
          <button onClick={() => onNavigate({ page: "classroom", classroomId: student.classroomId })}>{info.label}</button>
          <span>›</span>
          <strong>{student.artistName}</strong>
        </div>

        <div className="artist-showcase-head-v2051 artist-showcase-head-v2060">
          <div className="artist-profile-mini-v2051 artist-profile-mini-v2060">
            <AvatarView avatar={displayAvatar} alt={student.artistName} className="artist-avatar-v204 artist-avatar-v2051 artist-avatar-image-v2053" />
            <div>
              <span className="kicker">STUDENT ARTIST SHOWCASE</span>
              <h1>{student.artistName}</h1>
              <p>{student.name} · {info.label}</p>
            </div>
          </div>

          <div className="artist-showcase-actions-v2051 artist-showcase-actions-v2060">
            <button onClick={() => setShowcaseMode((value) => !value)}>
              {showcaseMode ? "ออกจากโหมดโชว์" : "โหมดโชว์ห้อง"}
            </button>
            <button onClick={() => onNavigate({ page: "roomedit", studentId: student.id })}>แก้ไขห้อง</button>
            <button onClick={() => onNavigate({ page: "portfolio", studentId: student.id })}>Portfolio PDF</button>
          </div>
        </div>

        <div className="artist-room-showcase-stage-v2051 artist-room-showcase-stage-v2060">
          <ArtistRoomScene
            student={studentForScene}
            roomStyle={roomStyle}
            artworks={roomSceneArtworks}
            shopItemsForSale={shopItems}
            onOpenArtwork={setSelectedArtwork}
          />
        </div>

        <div className="artist-stats-v204 artist-stats-v2051 artist-stats-v2060">
          <article><span>🖼️</span><strong>{stats.artworkCount}</strong><small>ผลงาน</small></article>
          <article><span>⭐</span><strong>{stats.stars}</strong><small>ดาวรวม</small></article>
          <article><span>🗳️</span><strong>{stats.votes}</strong><small>โหวต</small></article>
          <article><span>🎁</span><strong>{stats.gifts}</strong><small>ของขวัญ</small></article>
          <article><span>💎</span><strong>{student.points}</strong><small>แต้มสะสม</small></article>
          <article><span>🆕</span><strong>{localMyArtworks.length}</strong><small>อัปโหลดใหม่</small></article>
        </div>

        <div className="artist-quick-actions-v2060">
          <button onClick={() => onNavigate({ page: "upload" })}><span>⬆️</span><strong>ส่งผลงานใหม่</strong><small>เพิ่มงานเข้าห้องนี้</small></button>
          <button onClick={() => onNavigate({ page: "roomedit", studentId: student.id })}><span>🏠</span><strong>แก้ไขห้อง</strong><small>จัดผลงานและของตกแต่ง</small></button>
          <button onClick={() => onNavigate({ page: "missions" })}><span>🎯</span><strong>ภารกิจศิลป์</strong><small>สะสมแต้มและ Badge</small></button>
          <button onClick={() => onNavigate({ page: "shop" })}><span>🛒</span><strong>ร้านครูทิว</strong><small>แลกของแต่งห้อง</small></button>
        </div>
      </section>

      <section className="panel artist-topworks-panel-v2051 artist-topworks-panel-v2060">
        <div className="panel-title-row-v201 artist-section-row-v2051">
          <div>
            <span className="kicker">SHOWCASE HIGHLIGHTS</span>
            <h2>ผลงานเด่นของศิลปิน</h2>
            <p>เลือกจากคะแนนรวมของดาว โหวต และของขวัญ</p>
          </div>
          <button className="mini-btn-v201" onClick={() => onNavigate({ page: "upload" })}>+ เพิ่มผลงาน</button>
        </div>

        <div className="artist-topworks-grid-v2051">
          {topArtworks.map((artwork, index) => (
            <button key={artwork.id} onClick={() => setSelectedArtwork(artwork)}>
              <em>#{index + 1}</em>
              <div>{artwork.imageDataUrl ? <img src={artwork.imageDataUrl} alt={artwork.title} /> : <span>{artwork.emoji}</span>}</div>
              <strong>{artwork.title}</strong>
              <small>{artwork.technique}</small>
              <b className="artist-topwork-click-v2060">คลิกเพื่อดูภาพใหญ่</b>
            </button>
          ))}
        </div>
      </section>

      <div className="artist-layout-v2080 artist-layout-v204 artist-layout-v2051 artist-layout-v2067">
        <section className="panel artist-main-panel-v204 artist-main-panel-v2051 artist-main-panel-v2060">
          <div className="panel-title-row-v201 artist-section-row-v2051">
            <div>
              <span className="kicker">MY ARTWORKS</span>
              <h2>ผลงานทั้งหมดของศิลปิน</h2>
              <p>คลิกที่ผลงานเพื่อเปิดดูแบบขยาย</p>
            </div>
            <button className="mini-btn-v201" onClick={() => onNavigate({ page: "upload" })}>+ เพิ่มผลงาน</button>
          </div>

          {myArtworks.length ? (
            <div className="art-grid artist-art-grid-v204 artist-art-grid-v2051 artist-art-grid-v2060">
              {myArtworks.map((artwork) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  currentUser={currentUser}
                  engagement={engagements[artwork.id]}
                  engagements={engagements}
                  artworkList={myArtworks}
                  onEngageArtwork={onEngageArtwork}
                  onDeleteArtwork={onDeleteArtwork}
                  onOpenArtist={() => {}}
                />
              ))}
            </div>
          ) : (
            <div className="empty-artworks-v204">
              <span>🖼️</span>
              <strong>ยังไม่มีผลงานในห้องนี้</strong>
              <small>เมื่ออัปโหลดรูป ผลงานจะขึ้นแกลเลอรี่ทันที</small>
            </div>
          )}
        </section>

        <aside className="artist-side-v204 artist-side-v2051 artist-side-v2060 artist-side-v2067 artist-side-v2080">
          <section className="panel artist-profile-panel-v2051 artist-profile-panel-v2055 artist-profile-panel-v2060 artist-profile-panel-v2067">
            <span className="kicker">ARTIST PROFILE</span>
            <h2>การ์ดโปรไฟล์ศิลปิน</h2>
            <div className="artist-side-profile-v2051 artist-side-profile-v2055">
              <AvatarView avatar={displayAvatar} alt={student.artistName} className="artist-side-avatar-v2053 artist-side-avatar-v2055" />
              <strong>{student.artistName}</strong>
              <small>{student.name}</small>
              <em>{info.label}</em>
              <div className="artist-profile-mini-stats-v2055">
                <span>🖼️ {stats.artworkCount}</span>
                <span>⭐ {stats.stars}</span>
                <span>💎 {student.points}</span>
              </div>
            </div>
          </section>


          <section className="panel artist-avatar-picker-panel-v2053 artist-avatar-picker-panel-v2060 artist-avatar-picker-panel-v2067">
            <span className="kicker">AVATAR PROFILE</span>
            <h2>เลือก Avatar สำเร็จรูป</h2>
            <div className="avatar-picker-current-v2053 avatar-picker-current-v2069">
              <AvatarView avatar={displayAvatar} alt={student.artistName} />
              <div>
                <strong>{student.artistName}</strong>
                <small>Avatar ปัจจุบัน</small>
              </div>
            </div>

            <button type="button" className="avatar-open-popup-v2069" onClick={() => setAvatarPickerOpen(true)}>
              <span>👤</span>
              <strong>เลือก Avatar</strong>
              <small>เปิดหน้าต่างเลือกแบบใหญ่ เห็นรูปชัดเจน</small>
            </button>

            {avatarError && <div className="avatar-error-v2055">{avatarError}</div>}
            {avatarMessage && <div className="avatar-message-v20531">{avatarMessage}</div>}
          </section>

          <section className="panel artist-badge-panel-v2051 artist-badge-panel-v2060 artist-badge-panel-v2067">
            <span className="kicker">BADGES</span>
            <h2>เหรียญศิลปิน</h2>
            <div className="badge-list-v204 badge-list-v2051">
              {[...badgeList, ...earnedMissionBadges].map((badge) => (
                <article key={badge.id}>
                  <span>{badge.emoji}</span>
                  <strong>{badge.name}</strong>
                </article>
              ))}
            </div>
            <button className="mini-btn-v201 mission-link-v208" onClick={() => onNavigate({ page: "missions" })}>
              ไปทำภารกิจเพิ่ม
            </button>
          </section>

          <section className="panel artist-gift-panel-v2051 artist-gift-panel-v2060 artist-gift-panel-v2067">
            <span className="kicker">GIFTS</span>
            <h2>ของขวัญที่ได้รับ</h2>
            <div className="gift-list-v204 gift-list-v2051">
              {giftItems.map((gift) => (
                <article key={gift.id}>
                  <span>{gift.emoji}</span>
                  <strong>{gift.name}</strong>
                  <small>x{gift.count}</small>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <section className="panel decoration-panel-v204 decoration-panel-v2051 decoration-panel-v2060">
        <div className="panel-title-row-v201 artist-section-row-v2051">
          <div>
            <span className="kicker">ROOM DECORATION</span>
            <h2>สรุปการตกแต่งห้อง</h2>
            <p>ดูจำนวนผลงานบนผนัง ของตกแต่งที่ใช้อยู่ และไอเทมจากร้านครูทิว</p>
          </div>
          <div className="panel-actions-v2015">
            <button className="mini-btn-v201" onClick={() => onNavigate({ page: "roomedit", studentId: student.id })}>แก้ไขห้อง</button>
            <button className="mini-btn-v201" onClick={() => onNavigate({ page: "shop" })}>ร้านครูทิว</button>
          </div>
        </div>

        <div className="room-decoration-summary-v2016 room-decoration-summary-v2051">
          <article><span>🖼️</span><strong>ผลงานบนผนัง</strong><small>เลือกได้สูงสุด 3 งาน</small></article>
          <article><span>🏠</span><strong>ของตกแต่งที่ใช้อยู่</strong><small>{activeRoomItems.length} รายการ</small></article>
          <article><span>🛒</span><strong>ไอเทมจากร้าน</strong><small>{ownedItems.length} รายการ</small></article>
        </div>

        <div className="active-room-items-v2015 active-room-items-v2051">
          <h3>ไอเทมที่กำลังใช้ในห้อง</h3>
          {activeRoomItems.length ? (
            <div>
              {activeRoomItems.map((item) => (
                <article key={item.id}>
                  <span>{item.image ? <img src={item.image} alt={item.name} /> : item.emoji}</span>
                  <strong>{item.name}</strong>
                  <small>{item.category}</small>
                </article>
              ))}
            </div>
          ) : (
            <p>ยังใช้รูปแบบห้องเริ่มต้น</p>
          )}
        </div>
      </section>

      <section className="portfolio-card-v204 portfolio-card-v2051 portfolio-card-v2060 portfolio-card-v2067">
        <div>
          <span className="kicker">PORTFOLIO PDF</span>
          <h2>แฟ้มสะสมผลงานศิลปะ</h2>
          <p>
            Portfolio แยกจากระบบแต้ม ดาว และโหวต ใช้เฉพาะรูปผลงานที่อัปโหลด
            หน้า 1 เป็นคำนิยมครูพร้อมลายเซ็น หน้า 2 เป็นผลงานนักเรียน {portfolioRules.minArtworks}–{portfolioRules.maxArtworks} รูป
          </p>
        </div>
        <button className="primary" onClick={() => onNavigate({ page: "portfolio", studentId: student.id })}>สร้าง Portfolio PDF</button>
      </section>


      {avatarPickerOpen && (
        <div className="avatar-modal-backdrop-v2069" role="dialog" aria-modal="true">
          <section className="avatar-modal-v2069">
            <div className="avatar-modal-head-v2069">
              <div>
                <span className="kicker">AVATAR PROFILE</span>
                <h2>เลือก Avatar ของศิลปิน</h2>
                <p>เลือก Avatar สำเร็จรูปแบบใหญ่ หรืออัปโหลดรูปของตนเอง ระบบจะบันทึกทันทีใน Demo</p>
              </div>
              <button type="button" onClick={() => setAvatarPickerOpen(false)}>ปิด</button>
            </div>

            <div className="avatar-modal-preview-v2069">
              <AvatarView avatar={displayAvatar} alt={student.artistName} className="avatar-modal-current-v2069" />
              <div>
                <strong>{student.artistName}</strong>
                <small>{student.name} · {info.label}</small>
                <em>Avatar นี้จะแสดงในห้องศิลปิน รายชื่อศิลปิน และ Header</em>
              </div>
            </div>

            <label className="avatar-modal-upload-v2069">
              <input type="file" accept="image/*" onChange={handleCustomAvatarUpload} />
              <span>อัปโหลด Avatar ของตนเอง</span>
              <small>รองรับไฟล์รูปภาพ ไม่เกิน 1.5 MB</small>
            </label>

            <div className="avatar-modal-grid-v2069">
              {presetAvatars.map((avatar) => (
                <button
                  key={avatar.id}
                  className={displayAvatar === avatar.image ? "selected" : ""}
                  type="button"
                  onClick={() => chooseAvatar(avatar.image)}
                  title={avatar.label}
                >
                  <img src={avatar.image} alt={avatar.label} />
                  <small>{avatar.label}</small>
                </button>
              ))}
            </div>

            <div className="avatar-modal-actions-v2069">
              <button type="button" onClick={resetAvatar}>กลับไปใช้ Avatar เดิม</button>
              <button type="button" className="primary" onClick={() => setAvatarPickerOpen(false)}>ใช้ Avatar นี้</button>
            </div>

            {avatarError && <div className="avatar-error-v2055">{avatarError}</div>}
            {avatarMessage && <div className="avatar-message-v20531">{avatarMessage}</div>}
          </section>
        </div>
      )}

      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          artworkList={myArtworks}
          engagement={engagements[selectedArtwork.id]}
          engagements={engagements}
          onClose={() => setSelectedArtwork(null)}
          onEngageArtwork={onEngageArtwork}
          onSelectArtwork={setSelectedArtwork}
          onOpenArtist={() => setSelectedArtwork(null)}
        />
      )}
    </main>
  );
}
