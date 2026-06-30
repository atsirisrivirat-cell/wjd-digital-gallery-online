import React, { useMemo, useState } from "react";
import { getArtworksByClassroom, getStudentsByClassroom, getClassroomInfo } from "../data/demoData.js";
import ArtworkCard from "../components/ArtworkCard.jsx";
import ArtworkModal from "../components/ArtworkModal.jsx";
import AvatarView from "../components/AvatarView.jsx";
import { getStudentAvatar } from "../systems/localAvatarStore.js";

function getEngagement(engagements, artworkId) {
  return engagements?.[artworkId] ?? { votes: 0, stars: 0, gifts: 0, points: 0 };
}

function getArtworkScore(artwork, engagements) {
  const extra = getEngagement(engagements, artwork.id);
  const stars = Number(artwork.stars ?? 0) + Number(extra.stars ?? 0);
  const votes = Number(artwork.votes ?? 0) + Number(extra.votes ?? 0);
  const gifts = Number(artwork.gifts ?? 0) + Number(extra.gifts ?? 0);
  return stars * 18 + votes * 1.4 + gifts * 4;
}

function matchesArtworkSearch(artwork, query) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return true;
  return [artwork.title, artwork.technique, artwork.classroomId, artwork.studentId]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(keyword));
}

function FeaturedArtworkButton({ artwork, index, engagements, onClick }) {
  const extra = getEngagement(engagements, artwork.id);
  const totalVotes = Number(artwork.votes ?? 0) + Number(extra.votes ?? 0);
  const totalGifts = Number(artwork.gifts ?? 0) + Number(extra.gifts ?? 0);
  const totalStars = Number(artwork.stars ?? 0) + Number(extra.stars ?? 0);

  return (
    <button
      className={`featured-art-v203 featured-art-v2050 rank-${index + 1}`}
      type="button"
      onClick={onClick}
    >
      <em>อันดับ {index + 1}</em>
      <div className="featured-art-preview-v2050">
        {artwork.imageDataUrl ? <img src={artwork.imageDataUrl} alt={artwork.title} /> : <span>{artwork.emoji}</span>}
      </div>
      <strong>{artwork.title}</strong>
      <small>{artwork.technique}</small>
      <div className="featured-art-metrics-v2050">
        <b>⭐ {totalStars.toFixed(1)}</b>
        <b>🗳️ {totalVotes}</b>
        <b>🎁 {totalGifts}</b>
      </div>
      <span className="featured-clickhint-v2059">คลิกเพื่อดูภาพใหญ่</span>
    </button>
  );
}

export default function ClassroomPage({ classroomId, onNavigate, localArtworks = [], currentUser, avatarState = {}, engagements = {}, onEngageArtwork, onDeleteArtwork }) {
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [sortMode, setSortMode] = useState("latest");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [studentSearch, setStudentSearch] = useState("");

  const info = getClassroomInfo(classroomId);
  const roomArtworks = useMemo(() => (
    [...localArtworks.filter((artwork) => artwork.classroomId === classroomId), ...getArtworksByClassroom(classroomId)]
      .map((artwork, index) => ({
        ...artwork,
        createdAt: artwork.createdAt ?? `demo-${String(999 - index).padStart(3, "0")}`,
      }))
  ), [localArtworks, classroomId]);

  const localRoomArtworks = localArtworks.filter((artwork) => artwork.classroomId === classroomId);
  const demoRoomArtworks = getArtworksByClassroom(classroomId);
  const roomStudents = getStudentsByClassroom(classroomId);

  const topArtworks = useMemo(() => (
    [...roomArtworks]
      .sort((a, b) => getArtworkScore(b, engagements) - getArtworkScore(a, engagements))
      .slice(0, 3)
  ), [roomArtworks, engagements]);

  const filteredArtworks = useMemo(() => {
    const filtered = roomArtworks
      .filter((artwork) => sourceFilter === "all" ? true : sourceFilter === "local" ? artwork.isLocal : !artwork.isLocal)
      .filter((artwork) => matchesArtworkSearch(artwork, searchText));
    if (sortMode === "top") return filtered.sort((a, b) => getArtworkScore(b, engagements) - getArtworkScore(a, engagements));
    if (sortMode === "stars") return filtered.sort((a, b) => Number(b.stars ?? 0) - Number(a.stars ?? 0));
    return filtered.sort((a, b) => String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? "")));
  }, [roomArtworks, searchText, sortMode, sourceFilter, engagements]);

  const filteredStudents = roomStudents.filter((student) => {
    const keyword = studentSearch.trim().toLowerCase();
    if (!keyword) return true;
    return [student.artistName, student.name, student.id]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(keyword));
  });

  const totalStars = roomArtworks.reduce((sum, artwork) => {
    const extra = getEngagement(engagements, artwork.id);
    return sum + Number(artwork.stars ?? 0) + Number(extra.stars ?? 0);
  }, 0).toFixed(1);
  const totalVotes = roomArtworks.reduce((sum, artwork) => {
    const extra = getEngagement(engagements, artwork.id);
    return sum + Number(artwork.votes ?? 0) + Number(extra.votes ?? 0);
  }, 0);
  const totalGifts = roomArtworks.reduce((sum, artwork) => {
    const extra = getEngagement(engagements, artwork.id);
    return sum + Number(artwork.gifts ?? 0) + Number(extra.gifts ?? 0);
  }, 0);

  return (
    <main className="page classroom-page-v203 classroom-page-v2050 classroom-page-v2059">
      <section className="classroom-hero-v203 classroom-hero-v2050 classroom-hero-v2059">
        <div className="breadcrumb-v202 classroom-breadcrumb-v2050">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <button onClick={() => onNavigate({ page: "grade", gradeId: info.gradeId })}>{info.label.split("/")[0]}</button>
          <span>›</span>
          <strong>{info.label}</strong>
        </div>

        <div className="classroom-hero-grid-v203 classroom-hero-grid-v2050">
          <div className="classroom-title-v203 classroom-title-v2050">
            <span className="kicker">CLASSROOM GALLERY</span>
            <h1>ห้องแกลเลอรี่ {info.label}</h1>
            <p>
              ห้องจัดแสดงผลงานรวมของ {info.label} พร้อมผลงานเด่น รายชื่อศิลปิน และตัวกรองสำหรับค้นหาผลงานได้เร็วขึ้น
            </p>
            <div className="classroom-hero-actions-v2050">
              <button onClick={() => onNavigate({ page: "upload" })}>+ ส่งผลงาน</button>
              <button onClick={() => onNavigate({ page: "grade", gradeId: info.gradeId })}>เลือกห้องอื่น</button>
            </div>
          </div>

          <div className="classroom-stage-v203 classroom-stage-v2050" aria-hidden="true">
            <div className="stage-frame big">ART</div>
            <div className="stage-frame small one">⭐</div>
            <div className="stage-frame small two">🎁</div>
            <div className="stage-floor">{info.label} Gallery</div>
          </div>
        </div>

        <div className="classroom-stats-v203 classroom-stats-v2050">
          <article><span>🖼️</span><strong>{roomArtworks.length}</strong><small>ผลงาน</small></article>
          <article><span>🧑‍🎨</span><strong>{roomStudents.length}</strong><small>ศิลปิน</small></article>
          <article><span>⭐</span><strong>{totalStars}</strong><small>ดาวรวม</small></article>
          <article><span>🎁</span><strong>{totalGifts}</strong><small>ของขวัญ</small></article>
          <article><span>🗳️</span><strong>{totalVotes}</strong><small>โหวต</small></article>
          <article><span>🆕</span><strong>{localRoomArtworks.length}</strong><small>อัปโหลดใหม่</small></article>
          <article><span>🧩</span><strong>{demoRoomArtworks.length}</strong><small>ผลงาน Demo</small></article>
        </div>
      </section>

      <section className="panel classroom-featured-v203 classroom-featured-v2050 classroom-featured-v2059">
        <div className="panel-title-row-v201 classroom-section-row-v2050">
          <div>
            <span className="kicker">TOP 3 ARTWORKS</span>
            <h2>ผลงานเด่นของห้อง</h2>
            <p>เลือกจากคะแนนรวมของดาว โหวต และของขวัญ</p>
          </div>
          <button className="mini-btn-v201" onClick={() => setSortMode("top")}>เรียงตามยอดนิยม</button>
        </div>
        <div className="featured-artworks-v203 featured-artworks-v2050 featured-artworks-v2059">
          {topArtworks.map((artwork, index) => (
            <FeaturedArtworkButton
              key={artwork.id}
              artwork={artwork}
              index={index}
              engagements={engagements}
              onClick={() => setSelectedArtwork(artwork)}
            />
          ))}
        </div>
      </section>

      <div className="classroom-content-grid-v203 classroom-content-grid-v2050 classroom-content-grid-v2059">
        <section className="panel classroom-artwall-panel-v2050 classroom-artwall-panel-v2059">
          <div className="panel-title-row-v201 classroom-section-row-v2050">
            <div>
              <span className="kicker">ARTWORK WALL</span>
              <h2>ผลงานรวมของห้อง</h2>
              <p>ค้นหาและเรียงลำดับผลงานได้จากแถบด้านล่าง</p>
            </div>
            <button className="mini-btn-v201" onClick={() => onNavigate({ page: "upload" })}>+ อัปโหลด</button>
          </div>

          <div className="classroom-filter-bar-v2050">
            <input
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="ค้นหาชื่อผลงาน / เทคนิค..."
            />
            <div>
              <button className={sortMode === "latest" ? "active" : ""} onClick={() => setSortMode("latest")}>ล่าสุด</button>
              <button className={sortMode === "top" ? "active" : ""} onClick={() => setSortMode("top")}>ยอดนิยม</button>
              <button className={sortMode === "stars" ? "active" : ""} onClick={() => setSortMode("stars")}>ดาวสูง</button>
            </div>
            <div className="classroom-source-toggle-v2059">
              <button className={sourceFilter === "all" ? "active" : ""} onClick={() => setSourceFilter("all")}>ทั้งหมด</button>
              <button className={sourceFilter === "local" ? "active" : ""} onClick={() => setSourceFilter("local")}>อัปโหลดใหม่</button>
              <button className={sourceFilter === "demo" ? "active" : ""} onClick={() => setSourceFilter("demo")}>Demo</button>
            </div>
          </div>

          <div className="classroom-result-count-v2050">
            แสดง {filteredArtworks.length} จาก {roomArtworks.length} ผลงาน
          </div>

          <div className="art-grid classroom-art-grid-v203 classroom-art-grid-v2050 classroom-art-grid-v2059">
            {filteredArtworks.length === 0 && (
              <div className="classroom-empty-v2059">
                <span>🖼️</span>
                <strong>ยังไม่พบผลงานตามตัวกรอง</strong>
                <small>ลองเปลี่ยนคำค้นหา หรือกดอัปโหลดผลงานใหม่</small>
                <button onClick={() => onNavigate({ page: "upload" })}>+ ส่งผลงาน</button>
              </div>
            )}
            {filteredArtworks.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                artwork={artwork}
                currentUser={currentUser}
                engagement={engagements[artwork.id]}
                engagements={engagements}
                artworkList={filteredArtworks}
                onEngageArtwork={onEngageArtwork}
                onDeleteArtwork={onDeleteArtwork}
                onOpenArtist={(studentId) => onNavigate({ page: "artist", studentId })}
              />
            ))}
          </div>
        </section>

        <aside className="panel artist-sidebar-v203 artist-sidebar-v2050 artist-sidebar-v2059">
          <div className="classroom-section-row-v2050 sidebar-heading-v2050">
            <div>
              <span className="kicker">STUDENT ARTISTS</span>
              <h2>ศิลปินในห้อง</h2>
            </div>
            <small>{filteredStudents.length}/{roomStudents.length}</small>
          </div>

          <input
            className="student-search-v2050"
            value={studentSearch}
            onChange={(event) => setStudentSearch(event.target.value)}
            placeholder="ค้นหาศิลปิน..."
          />

          <div className="artist-list-v203 artist-list-v2050">
            {filteredStudents.map((student) => (
              <button
                key={student.id}
                type="button"
                onClick={() => onNavigate({ page: "artist", studentId: student.id })}
              >
                <AvatarView avatar={getStudentAvatar(student, avatarState)} alt={student.artistName} className="classroom-student-avatar-v2053" />
                <b>{student.artistName}</b>
                <small>{student.name}</small>
                <em>{student.points} แต้ม</em>
                <span className="student-mini-progress-v2059">
                  <i style={{ width: `${Math.min(100, Math.max(8, Number(student.points ?? 0) / 2))}%` }} />
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>

      {selectedArtwork && (
        <ArtworkModal
          artwork={selectedArtwork}
          artworkList={roomArtworks}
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
