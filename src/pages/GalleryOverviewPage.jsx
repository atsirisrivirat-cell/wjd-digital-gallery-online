import React, { useMemo } from "react";
import {
  grades,
  getArtworksByClassroom,
  getRooms,
  getStudentById,
  getClassroomInfo,
} from "../data/demoData.js";

function getEngagement(engagements, artworkId) {
  return engagements?.[artworkId] ?? { stars: 0, votes: 0, gifts: 0, points: 0 };
}

function getAllDemoArtworks() {
  return grades.flatMap((grade) =>
    getRooms(grade.id).flatMap((room) =>
      getArtworksByClassroom(room.id).map((artwork, index) => ({
        ...artwork,
        sourceOrder: index,
        isDemo: true,
      }))
    )
  );
}

function buildArtworkCard(artwork, engagements) {
  const student = getStudentById(artwork.studentId);
  const classroom = getClassroomInfo(artwork.classroomId);
  const engagement = getEngagement(engagements, artwork.id);
  const totalVotes = (artwork.votes ?? 0) + (engagement.votes ?? 0);
  const totalGifts = (artwork.gifts ?? 0) + (engagement.gifts ?? 0);
  return {
    ...artwork,
    student,
    classroom,
    totalVotes,
    totalGifts,
    createdSort: artwork.createdAt ? Date.parse(artwork.createdAt) : (100000 - (artwork.sourceOrder ?? 0)),
  };
}

export default function GalleryOverviewPage({ onNavigate, localArtworks = [], engagements = {} }) {
  const { latest, topVoted, popularRooms, totals } = useMemo(() => {
    const demo = getAllDemoArtworks();
    const all = [...localArtworks, ...demo].map((artwork) => buildArtworkCard(artwork, engagements));

    const latestItems = [...all]
      .sort((a, b) => (b.createdSort || 0) - (a.createdSort || 0))
      .slice(0, 5);

    const topVoteItems = [...all]
      .sort((a, b) => (b.totalVotes || 0) - (a.totalVotes || 0))
      .slice(0, 5);

    const rooms = grades.flatMap((grade) => getRooms(grade.id)).map((room) => {
      const artworks = all.filter((artwork) => artwork.classroomId === room.id);
      const votes = artworks.reduce((sum, artwork) => sum + (artwork.totalVotes ?? 0), 0);
      const gifts = artworks.reduce((sum, artwork) => sum + (artwork.totalGifts ?? 0), 0);
      return {
        ...room,
        artworks,
        votes,
        gifts,
        score: artworks.length * 10 + votes + gifts * 2,
      };
    });

    return {
      latest: latestItems,
      topVoted: topVoteItems,
      popularRooms: rooms.sort((a, b) => b.score - a.score).slice(0, 5),
      totals: {
        artworks: all.length,
        votes: all.reduce((sum, artwork) => sum + (artwork.totalVotes ?? 0), 0),
        rooms: rooms.length,
      },
    };
  }, [localArtworks, engagements]);

  function renderArtworkCard(artwork, index, showRank = false) {
    return (
      <button
        key={artwork.id}
        className="gallery-art-card-v2012"
        type="button"
        onClick={() => onNavigate({ page: "artist", studentId: artwork.studentId })}
      >
        {showRank && <em className="rank-badge-v2012">#{index + 1}</em>}
        <div className="gallery-art-image-v2012">
          {artwork.imageDataUrl ? <img src={artwork.imageDataUrl} alt={artwork.title} /> : <span>{artwork.emoji}</span>}
        </div>
        <div className="gallery-art-info-v2012">
          <strong>{artwork.title}</strong>
          <small>โดย {artwork.student?.artistName ?? "ศิลปินนักเรียน"} · {artwork.classroom?.label}</small>
          <div>
            <span>🗳️ {artwork.totalVotes}</span>
            <span>🎁 {artwork.totalGifts}</span>
          </div>
        </div>
      </button>
    );
  }

  return (
    <main className="page gallery-overview-page-v2012">
      <section className="gallery-overview-hero-v2012">
        <div className="gallery-title-box-v2012">
          <span className="kicker">ART EXHIBITION</span>
          <h1>แกลเลอรี่ผลงานศิลปะของนักเรียน</h1>
          <p>พื้นที่จัดแสดงผลงานล่าสุด ผลงานยอดโหวต และห้องแกลเลอรี่ยอดนิยมของนักเรียน ม.3–ม.6</p>
        </div>

        <div className="gallery-grade-tabs-v2012">
          {grades.map((grade) => (
            <button key={grade.id} onClick={() => onNavigate({ page: "grade", gradeId: grade.id })}>
              {grade.label}
            </button>
          ))}
        </div>

        <div className="gallery-overview-stats-v2012">
          <article><span>🖼️</span><strong>{totals.artworks}</strong><small>ผลงานรวม</small></article>
          <article><span>🗳️</span><strong>{totals.votes}</strong><small>โหวตรวม</small></article>
          <article><span>🏛️</span><strong>{totals.rooms}</strong><small>ห้องแกลเลอรี่</small></article>
        </div>
      </section>

      <section className="gallery-section-v2012">
        <div className="gallery-section-title-v2012">
          <div>
            <span>✨ อัปเดตล่าสุด</span>
            <h2>ผลงานล่าสุด</h2>
            <p>5 ผลงานล่าสุดจากนักเรียน ม.3–ม.6</p>
          </div>
          <button onClick={() => onNavigate({ page: "upload" })}>อัปโหลดผลงาน</button>
        </div>
        <div className="gallery-art-row-v2012">
          {latest.map((artwork, index) => renderArtworkCard(artwork, index))}
        </div>
      </section>

      <section className="gallery-section-v2012">
        <div className="gallery-section-title-v2012">
          <div>
            <span>🏆 ผลงานยอดนิยม</span>
            <h2>ผลงานที่ผลโหวตเยอะ</h2>
            <p>5 ผลงานที่ได้รับโหวตสูงสุดจากนักเรียน ม.3–ม.6</p>
          </div>
          <button onClick={() => onNavigate({ page: "classroom", classroomId: "m5-1" })}>ดูห้องตัวอย่าง</button>
        </div>
        <div className="gallery-art-row-v2012">
          {topVoted.map((artwork, index) => renderArtworkCard(artwork, index, true))}
        </div>
      </section>

      <section className="gallery-section-v2012">
        <div className="gallery-section-title-v2012">
          <div>
            <span>🏛️ ห้องยอดนิยม</span>
            <h2>ห้องแกลเลอรี่ยอดนิยม</h2>
            <p>5 ห้องที่มีผลงานและผลโหวตโดดเด่นจาก ม.3–ม.6</p>
          </div>
          <button onClick={() => onNavigate({ page: "grade", gradeId: "m5" })}>เลือกห้องเรียน</button>
        </div>

        <div className="popular-room-grid-v2012">
          {popularRooms.map((room, index) => (
            <button
              key={room.id}
              className="popular-room-card-v2012"
              type="button"
              onClick={() => onNavigate({ page: "classroom", classroomId: room.id })}
            >
              <em>#{index + 1}</em>
              <span>{room.coverEmoji}</span>
              <strong>{room.label}</strong>
              <small>{room.artworks.length} ผลงาน · {room.votes} โหวต</small>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
