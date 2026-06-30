import React from "react";
import { homeStats, featuredRooms, getAllDemoArtworks } from "../data/demoData.js";

const doorLinks = [
  { id: "m3", label: "ม.3", caption: "คลิกเพื่อเข้าสู่แกลเลอรี่ ม.3", route: { page: "grade", gradeId: "m3" } },
  { id: "m4", label: "ม.4", caption: "คลิกเพื่อเข้าสู่แกลเลอรี่ ม.4", route: { page: "grade", gradeId: "m4" } },
  { id: "m5", label: "ม.5", caption: "คลิกเพื่อเข้าสู่แกลเลอรี่ ม.5", route: { page: "grade", gradeId: "m5" } },
  { id: "m6", label: "ม.6", caption: "คลิกเพื่อเข้าสู่แกลเลอรี่ ม.6", route: { page: "grade", gradeId: "m6" } },
];

const latestArtworks = getAllDemoArtworks().slice(0, 4);

export default function HomePage({ onNavigate }) {
  return (
    <main className="home-page-v2023">
      <section className="home-hero-v2023" aria-label="หน้าแรก WJD Digital Art Gallery">
        <img
          src="/assets/ui/home-doorglow-background.webp"
          alt="Pixel art fantasy gallery background"
          className="home-hero-bg-v2023"
          draggable="false"
        />

        <div className="home-hero-dimmer-v2023" />
        <div className="home-mini-title-v2026">
          <span>ART GALLERY FIRST</span>
          <strong>เลือกประตูเพื่อเข้าสู่แกลเลอรี่</strong>
        </div>

        <div className="door-sign-layer-v2024" aria-hidden="true">
          {doorLinks.map((door) => (
            <div key={`sign-${door.id}`} className={`door-sign-v2024 ${door.id}`}>
              <span>{door.label}</span>
            </div>
          ))}
        </div>

        <div className="door-hotspots-v2023">
          {doorLinks.map((door) => (
            <button
              key={door.id}
              type="button"
              className={`door-hotspot-v2023 ${door.id}`}
              onClick={() => onNavigate(door.route)}
              aria-label={door.caption}
              title={door.caption}
            >
              <span className="door-badge-v2023">{door.label}</span>
              <span className="door-cta-v2023">เข้าสู่ Gallery</span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-stats-v2023">
        {homeStats.map((item) => (
          <article key={item.id}>
            <span>{item.icon}</span>
            <div>
              <small>{item.label}</small>
              <strong>{item.value}</strong>
            </div>
          </article>
        ))}
      </section>

      <section className="home-grid-v2023">
        <article className="home-panel-v2023 latest-panel-v2023">
          <header>
            <div>
              <span>ผลงานอัปเดตล่าสุด</span>
              <h2>ผลงานเด่นล่าสุด</h2>
            </div>
            <button type="button" onClick={() => onNavigate({ page: 'gallery' })}>ดูทั้งหมด</button>
          </header>

          <div className="latest-grid-v2023">
            {latestArtworks.map((artwork) => (
              <button
                key={artwork.id}
                type="button"
                className="latest-card-v2023"
                onClick={() => onNavigate({ page: 'classroom', classroomId: artwork.classroomId })}
              >
                <div className="latest-thumb-v2023">
                  {artwork.imageDataUrl ? (
                    <img src={artwork.imageDataUrl} alt={artwork.title} />
                  ) : (
                    <span>{artwork.emoji}</span>
                  )}
                </div>
                <strong>{artwork.title}</strong>
                <small>{artwork.technique}</small>
                <em>♥ {artwork.votes ?? 0}</em>
              </button>
            ))}
          </div>
        </article>

        <article className="home-panel-v2023 room-panel-v2023">
          <header>
            <div>
              <span>ห้องยอดนิยม</span>
              <h2>ห้องแนะนำ</h2>
            </div>
            <button type="button" onClick={() => onNavigate({ page: 'gallery' })}>ดูทั้งหมด</button>
          </header>

          <div className="room-list-v2023">
            {featuredRooms.map((room, index) => (
              <button
                key={room.id}
                type="button"
                className="room-item-v2023"
                onClick={() => onNavigate({ page: 'classroom', classroomId: room.id })}
              >
                <span className={`room-rank-v2023 rank-${index+1}`}>{index + 1}</span>
                <div className="room-main-v2023">
                  <strong>{room.label}</strong>
                  <small>{room.subtitle}</small>
                </div>
                <em>{room.artworks} ผลงาน · {room.stars} ดาว</em>
              </button>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
