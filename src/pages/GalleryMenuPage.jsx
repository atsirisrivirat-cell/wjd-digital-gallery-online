import React, { useMemo, useState } from "react";
import {
  grades,
  getAllDemoArtworks,
  getAllRooms,
  getArtworksByClassroom,
} from "../data/demoData.js";
import ArtworkModal from "../components/ArtworkModal.jsx";

function getEngagement(engagements, artworkId) {
  return engagements?.[artworkId] ?? { votes: 0, stars: 0, gifts: 0, points: 0 };
}

function ArtworkShowcaseCard({ artwork, index, subtitle, onClick }) {
  return (
    <button className="gallery-art-showcase-v2012layout gallery-art-showcase-v2049 gallery-art-popup-trigger-v20574 gallery-art-showcase-v2077" type="button" onClick={onClick} title="คลิกเพื่อเปิดภาพใหญ่ พร้อมโหวต ให้ดาว และของขวัญ">
      <div className="showcase-rank-v2012layout">{index + 1}</div>
      <div className="showcase-image-v2012layout showcase-image-v2049">
        {artwork.imageDataUrl ? <img src={artwork.imageDataUrl} alt={artwork.title} /> : <span>{artwork.emoji}</span>}
      </div>
      <div className="showcase-info-v2012layout showcase-info-v2049 showcase-info-v2077">
        <strong>{artwork.title}</strong>
        <small>{subtitle}</small>
        <em>{artwork.technique}</em>
        <span className="showcase-clickhint-v20573 showcase-clickhint-v20574">🔍 เปิดภาพใหญ่ / โหวต / ให้ดาว</span>
      </div>
    </button>
  );
}

function GradeGate({ grade, index, onNavigate }) {
  const palette = ["amber", "rose", "blue", "green"][index % 4];
  return (
    <button
      className={`gallery-grade-gate-v2049 gate-${palette}-v2049`}
      type="button"
      onClick={() => onNavigate({ page: "grade", gradeId: grade.id })}
    >
      <span className="gate-glow-v2049" />
      <div className="gate-door-v2049">
        <b>{grade.label}</b>
        <small>{grade.rooms} ห้อง</small>
      </div>
      <div className="gate-copy-v2049">
        <strong>ชั้น {grade.label}</strong>
        <small>เข้าสู่โซนจัดแสดงผลงานนักเรียน</small>
      </div>
    </button>
  );
}

export default function GalleryMenuPage({ onNavigate, localArtworks = [], engagements = {}, onEngageArtwork }) {
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [modalList, setModalList] = useState([]);
  const [viewMode, setViewMode] = useState("latest");

  const galleryOverview = useMemo(() => {
    const demoArtworks = getAllDemoArtworks();
    const allArtworks = [
      ...localArtworks.map((artwork) => ({
        ...artwork,
        sourceType: "local",
        createdAt: artwork.createdAt ?? new Date().toISOString(),
      })),
      ...demoArtworks.map((artwork) => ({
        ...artwork,
        sourceType: "demo",
      })),
    ];

    const latest = [...allArtworks]
      .sort((a, b) => String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")))
      .slice(0, 5);

    const topVoted = [...allArtworks]
      .map((artwork) => {
        const extra = getEngagement(engagements, artwork.id);
        return {
          ...artwork,
          totalVotes: Number(artwork.votes ?? 0) + Number(extra.votes ?? 0),
        };
      })
      .sort((a, b) => b.totalVotes - a.totalVotes)
      .slice(0, 5);

    const popularRooms = getAllRooms()
      .map((room) => {
        const demoRoomArtworks = getArtworksByClassroom(room.id);
        const localRoomArtworks = localArtworks.filter((artwork) => artwork.classroomId === room.id);
        const roomArtworks = [...demoRoomArtworks, ...localRoomArtworks];
        const votes = roomArtworks.reduce((sum, artwork) => {
          const extra = getEngagement(engagements, artwork.id);
          return sum + Number(artwork.votes ?? 0) + Number(extra.votes ?? 0);
        }, 0);

        return {
          ...room,
          totalArtwork: roomArtworks.length,
          totalVotes: votes,
          score: votes + roomArtworks.length * 8,
          previewArtworks: roomArtworks.slice(0, 3),
        };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const totalVotes = allArtworks.reduce((sum, artwork) => {
      const extra = getEngagement(engagements, artwork.id);
      return sum + Number(artwork.votes ?? 0) + Number(extra.votes ?? 0);
    }, 0);

    return { latest, topVoted, popularRooms, allArtworks, totalVotes };
  }, [localArtworks, engagements]);

  const activeArtworks = viewMode === "top" ? galleryOverview.topVoted : galleryOverview.latest;

  return (
    <main className="page gallery-menu-page-v2012fix gallery-menu-bg-v2029 gallery-real-transparent-v2033 gallery-page-v2049 gallery-page-v2076 gallery-page-v2077">
      <section className="gallery-hero-v2049 gallery-hero-v2077">
        <div className="breadcrumb-v202 gallery-breadcrumb-v2049">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <strong>เมนูแกลเลอรี่</strong>
        </div>

        <div className="gallery-hero-grid-v2049">
          <div className="gallery-hero-copy-v2049">
            <span className="kicker">WJD DIGITAL ART GALLERY</span>
            <h1>หอศิลป์ดิจิทัล โรงเรียนเวียงเจดีย์วิทยา</h1>
            <p>
              เลือกชั้นเรียนเพื่อเข้าสู่ห้องจัดแสดงผลงาน หรือชมผลงานล่าสุดและห้องยอดนิยมจากนักเรียน ม.3–ม.6
            </p>
            <div className="gallery-hero-actions-v2049">
              <button onClick={() => onNavigate({ page: "upload" })}>ส่งผลงาน</button>
              <button onClick={() => onNavigate({ page: "shop" })}>ร้านครูทิว</button>
              <button onClick={() => onNavigate({ page: "missions" })}>ภารกิจศิลป์</button>
            </div>
          </div>

          <div className="gallery-hero-stats-v2049">
            <article>
              <strong>{grades.length}</strong>
              <small>ระดับชั้น</small>
            </article>
            <article>
              <strong>{getAllRooms().length}</strong>
              <small>ห้องเรียน</small>
            </article>
            <article>
              <strong>{galleryOverview.allArtworks.length}</strong>
              <small>ผลงาน</small>
            </article>
            <article>
              <strong>{galleryOverview.totalVotes}</strong>
              <small>โหวตสะสม</small>
            </article>
          </div>
        </div>
      </section>

      <section className="gallery-entrance-panel-v2049">
        <div className="gallery-section-heading-v2049 gallery-section-heading-v2077">
          <div>
            <span className="kicker">ENTER GALLERY ZONES</span>
            <h2>เลือกโซนชั้นเรียน</h2>
          </div>
          <small>ทางเข้าแกลเลอรี่ ม.3–ม.6</small>
        </div>

        <div className="gallery-grade-gates-v2049">
          {grades.map((grade, index) => (
            <GradeGate key={grade.id} grade={grade} index={index} onNavigate={onNavigate} />
          ))}
        </div>
      </section>

      <section className="gallery-content-grid-v2049 gallery-content-stack-v20491">
        <article className="panel gallery-feature-section-v2012layout gallery-feature-section-v2049">
          <div className="gallery-section-heading-v2049 gallery-section-heading-v2077">
            <div>
              <span className="kicker">{viewMode === "top" ? "TOP VOTES" : "LATEST ARTWORKS"}</span>
              <h2>{viewMode === "top" ? "ผลงานโหวตสูงสุด" : "ผลงานล่าสุด"}</h2>
            </div>
            <div className="gallery-toggle-v2049 gallery-toggle-v2076 gallery-toggle-v2077">
              <button className={viewMode === "latest" ? "active" : ""} onClick={() => setViewMode("latest")}>ล่าสุด</button>
              <button className={viewMode === "top" ? "active" : ""} onClick={() => setViewMode("top")}>ยอดนิยม</button>
            </div>
          </div>

          <div className="gallery-art-showcase-grid-v2012layout gallery-art-showcase-grid-v2049">
            {activeArtworks.map((artwork, index) => (
              <ArtworkShowcaseCard
                key={artwork.id}
                artwork={artwork}
                index={index}
                subtitle={viewMode === "top"
                  ? `🗳️ ${artwork.totalVotes} โหวต · ${artwork.classroomId.toUpperCase()}`
                  : `${artwork.classroomId.toUpperCase()} · ผลงานล่าสุด`
                }
                onClick={() => { setSelectedArtwork(artwork); setModalList(activeArtworks); }}
              />
            ))}
          </div>
        </article>

        <article className="panel gallery-feature-section-v2012layout gallery-feature-section-v2049 gallery-rooms-panel-v2049">
          <div className="gallery-section-heading-v2049 gallery-section-heading-v2077">
            <div>
              <span className="kicker">POPULAR ROOMS</span>
              <h2>ห้องแกลเลอรี่ยอดนิยม</h2>
            </div>
            <small>แสดงเฉพาะ 3 ห้องเด่นที่สุด</small>
          </div>

          <div className="gallery-room-showcase-grid-v2012layout gallery-room-showcase-grid-v2049">
            {galleryOverview.popularRooms.map((room, index) => (
              <button
                key={room.id}
                className="gallery-room-showcase-v2012layout gallery-room-showcase-v2049 gallery-room-showcase-v2077"
                onClick={() => onNavigate({ page: "classroom", classroomId: room.id })}
              >
                <div className="showcase-rank-v2012layout">{index + 1}</div>
                <div className="room-preview-wall-v2012layout room-preview-wall-v2049">
                  <span className="room-main-emoji-v2012layout">{room.coverEmoji}</span>
                  <div>
                    {room.previewArtworks.map((artwork) => (
                      <span key={artwork.id}>{artwork.imageDataUrl ? "🖼️" : artwork.emoji}</span>
                    ))}
                  </div>
                </div>
                <div className="showcase-info-v2012layout showcase-info-v2049 showcase-info-v2077">
                  <strong>{room.label}</strong>
                  <small>🖼️ {room.totalArtwork} ผลงาน · 🗳️ {room.totalVotes} โหวต</small>
                  <em>คะแนนความนิยม {room.score}</em>
                </div>
              </button>
            ))}
          </div>
        </article>
      </section>

      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          artworkList={modalList}
          engagement={engagements[selectedArtwork.id]}
          engagements={engagements}
          onClose={() => setSelectedArtwork(null)}
          onEngageArtwork={onEngageArtwork}
          onSelectArtwork={setSelectedArtwork}
          onOpenArtist={(studentId) => {
            setSelectedArtwork(null);
            onNavigate({ page: "artist", studentId });
          }}
        />
      )}
    </main>
  );
}
