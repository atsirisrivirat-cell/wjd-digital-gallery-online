import React, { useMemo } from "react";
import {
  grades,
  getRooms,
  getGradeSummary,
  gradeThemes,
  getArtworksByClassroom,
} from "../data/demoData.js";

function getEngagement(engagements, artworkId) {
  return engagements?.[artworkId] ?? { votes: 0, stars: 0, gifts: 0, points: 0 };
}

function getRoomScore(room, engagements) {
  return Number(room.stars ?? 0) + Number(room.gifts ?? 0) * 3 + Number(room.latestCount ?? 0) * 8;
}

export default function GradePage({ gradeId, onNavigate, localArtworks = [], engagements = {} }) {
  const grade = grades.find((item) => item.id === gradeId);
  const rooms = getRooms(gradeId);
  const baseSummary = getGradeSummary(gradeId);
  const theme = gradeThemes[gradeId] ?? {
    title: "แกลเลอรี่ระดับชั้น",
    subtitle: "เลือกห้องเพื่อเข้าชมผลงาน",
    icon: "🏛️",
    tone: "blue",
  };

  const gradeData = useMemo(() => {
    const enrichedRooms = rooms.map((room) => {
      const demoArtworks = getArtworksByClassroom(room.id);
      const localRoomArtworks = localArtworks.filter((artwork) => artwork.classroomId === room.id);
      const allRoomArtworks = [...localRoomArtworks, ...demoArtworks];

      const totalVotes = allRoomArtworks.reduce((sum, artwork) => {
        const extra = getEngagement(engagements, artwork.id);
        return sum + Number(artwork.votes ?? 0) + Number(extra.votes ?? 0);
      }, 0);

      const latestPreview = allRoomArtworks.slice(0, 3);
      return {
        ...room,
        totalArtwork: allRoomArtworks.length,
        localCount: localRoomArtworks.length,
        totalVotes,
        latestPreview,
        score: getRoomScore(room, engagements) + totalVotes,
      };
    });

    const featuredRooms = [...enrichedRooms].sort((a, b) => b.score - a.score).slice(0, 3);
    const allPreviewArtworks = enrichedRooms.flatMap((room) =>
      room.latestPreview.map((artwork) => ({ ...artwork, roomLabel: room.label }))
    ).slice(0, 5);

    const localArtworkCount = localArtworks.filter((artwork) => artwork.classroomId?.startsWith(`${gradeId}-`)).length;
    const totalVotes = enrichedRooms.reduce((sum, room) => sum + room.totalVotes, 0);

    return {
      rooms: enrichedRooms,
      featuredRooms,
      allPreviewArtworks,
      localArtworkCount,
      totalVotes,
      summary: {
        ...baseSummary,
        artworks: enrichedRooms.reduce((sum, room) => sum + room.totalArtwork, 0),
      },
    };
  }, [rooms, localArtworks, engagements, gradeId, baseSummary]);

  if (!grade) {
    return (
      <main className="page">
        <section className="title">
          <h1>ไม่พบระดับชั้น</h1>
          <button className="primary" onClick={() => onNavigate({ page: "gallery" })}>กลับแกลเลอรี่</button>
        </section>
      </main>
    );
  }

  return (
    <main className={`page grade-page-v202 grade-page-v2058 grade-tone-${theme.tone}`}>
      <section className="grade-hero-v202 grade-hero-v2058">
        <div className="breadcrumb-v202 grade-breadcrumb-v2058">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <button onClick={() => onNavigate({ page: "gallery" })}>แกลเลอรี่</button>
          <span>›</span>
          <strong>{grade.label}</strong>
        </div>

        <div className="grade-hero-layout-v2058">
          <div className="grade-hero-copy-v2058">
            <div className="grade-badge-v202 grade-badge-v2058">{theme.icon}</div>
            <span className="kicker">LEVEL GALLERY ZONE</span>
            <h1>ประตูแกลเลอรี่ {grade.label}</h1>
            <p>{theme.title} — {theme.subtitle}</p>

            <div className="grade-hero-actions-v2058">
              <button onClick={() => onNavigate({ page: "gallery" })}>กลับเมนูแกลเลอรี่</button>
              <button onClick={() => onNavigate({ page: "upload" })}>ส่งผลงานเข้าชั้นนี้</button>
            </div>
          </div>

          <div className="grade-feature-card-v2058">
            <span>ห้องเด่น</span>
            <strong>{gradeData.featuredRooms[0]?.label ?? grade.label}</strong>
            <small>{gradeData.featuredRooms[0]?.subtitle ?? "เลือกห้องเพื่อชมผลงาน"}</small>
            <button
              type="button"
              onClick={() => onNavigate({ page: "classroom", classroomId: gradeData.featuredRooms[0]?.id ?? `${gradeId}-1` })}
            >
              เข้าห้องเด่น
            </button>
          </div>
        </div>

        <div className="grade-summary-v202 grade-summary-v2058">
          <article><span>🏛️</span><strong>{rooms.length}</strong><small>ห้องแกลเลอรี่</small></article>
          <article><span>🖼️</span><strong>{gradeData.summary.artworks}</strong><small>ผลงานจัดแสดง</small></article>
          <article><span>🧑‍🎨</span><strong>{baseSummary.artists}</strong><small>ศิลปินนักเรียน</small></article>
          <article><span>⭐</span><strong>{baseSummary.stars}</strong><small>ดาวรวม</small></article>
          <article><span>🆕</span><strong>{gradeData.localArtworkCount}</strong><small>อัปโหลดใหม่</small></article>
          <article><span>🗳️</span><strong>{gradeData.totalVotes}</strong><small>โหวตในชั้น</small></article>
        </div>
      </section>

      <section className="grade-featured-zone-v2058">
        <div className="section-title-v202 section-title-v2058">
          <div>
            <span className="kicker">FEATURED CLASSROOMS</span>
            <h2>ห้องเด่นประจำ {grade.label}</h2>
          </div>
          <p>ห้องที่มีคะแนนรวมสูงจากผลงาน ดาว ของขวัญ และโหวต</p>
        </div>

        <div className="featured-room-grid-v2058">
          {gradeData.featuredRooms.map((room, index) => (
            <button
              key={room.id}
              className={`featured-room-card-v2058 rank-${index + 1}`}
              type="button"
              onClick={() => onNavigate({ page: "classroom", classroomId: room.id })}
            >
              <em>TOP {index + 1}</em>
              <span>{room.coverEmoji}</span>
              <strong>{room.label}</strong>
              <small>{room.subtitle}</small>
              <div>
                <b>🖼️ {room.totalArtwork}</b>
                <b>🗳️ {room.totalVotes}</b>
                <b>⭐ {room.stars}</b>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="grade-latest-strip-v2058">
        <div className="section-title-v202 section-title-v2058">
          <div>
            <span className="kicker">LATEST PREVIEW</span>
            <h2>ตัวอย่างผลงานในชั้นนี้</h2>
          </div>
          <p>ตัวอย่างจากห้องต่าง ๆ เพื่อให้เห็นบรรยากาศก่อนเข้าชม</p>
        </div>

        <div className="grade-preview-art-grid-v2058">
          {gradeData.allPreviewArtworks.map((artwork) => (
            <article key={`${artwork.roomLabel}-${artwork.id}`}>
              <div>
                {artwork.imageDataUrl ? <img src={artwork.imageDataUrl} alt={artwork.title} /> : <span>{artwork.emoji}</span>}
              </div>
              <strong>{artwork.title}</strong>
              <small>{artwork.roomLabel} · {artwork.technique}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="room-map-v202 room-map-v2058" aria-label={`เลือกห้องเรียน ${grade.label}`}>
        <div className="section-title-v202 section-title-v2058">
          <div>
            <span className="kicker">CLASSROOM GALLERIES</span>
            <h2>เลือกห้องแกลเลอรี่</h2>
          </div>
          <p>คลิกห้องเพื่อดูผลงานรวมของห้อง รายชื่อศิลปิน และกิจกรรมในห้อง</p>
        </div>

        <div className="room-grid-v202 room-grid-v2058">
          {gradeData.rooms.map((room) => (
            <button
              key={room.id}
              className={room.highlight ? "room-card-v202 room-card-v2058 highlight" : "room-card-v202 room-card-v2058"}
              type="button"
              onClick={() => onNavigate({ page: "classroom", classroomId: room.id })}
            >
              <div className="room-cover-v202 room-cover-v2058">
                <span>{room.coverEmoji}</span>
                {room.highlight && <em>HOT</em>}
              </div>

              <div className="room-card-body-v202 room-card-body-v2058">
                <strong>{room.label}</strong>
                <small>{room.subtitle}</small>

                <div className="room-metrics-v202 room-metrics-v2058">
                  <span>🖼️ {room.totalArtwork}</span>
                  <span>🧑‍🎨 {room.artistCount}</span>
                  <span>🗳️ {room.totalVotes}</span>
                  <span>🎁 {room.gifts}</span>
                </div>

                <div className="room-enter-v202 room-enter-v2058">
                  เข้าสู่ห้อง Gallery <b>›</b>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
