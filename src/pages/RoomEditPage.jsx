import React, { useMemo, useState } from "react";
import { getArtworksByStudent, getClassroomInfo, getStudentById } from "../data/demoData.js";
import ArtistRoomScene from "../components/ArtistRoomScene.jsx";
import { getActiveRoomItems, getLayerForItem, getPositionForItem, getScaleForItem, isDecorationLocked, roomLayouts } from "../systems/localRoomStyleStore.js";

const categoryTabs = [
  { id: "all", label: "ทั้งหมด", short: "ทั้งหมด" },
  { id: "เฟอร์นิเจอร์", label: "เฟอร์นิเจอร์", short: "เฟอร์ฯ" },
  { id: "ต้นไม้และของพื้น", label: "ต้นไม้และของพื้น", short: "ต้นไม้" },
  { id: "ของแขวนผนัง", label: "ของแขวนผนัง", short: "ผนัง" },
  { id: "ของรางวัล", label: "ของรางวัล", short: "รางวัล" },
  { id: "ของขวัญ", label: "ของขวัญ", short: "ของขวัญ" },
  { id: "ของตกแต่งพิเศษ", label: "ของตกแต่งพิเศษ", short: "พิเศษ" },
];

const decorCategories = categoryTabs.filter((tab) => tab.id !== "all").map((tab) => tab.id);

function getCategoryHint(category) {
  const hints = {
    "เฟอร์นิเจอร์": "วางบนพื้นบริเวณกลางห้อง",
    "ต้นไม้และของพื้น": "วางมุมซ้าย/ขวาของพื้น",
    "ของแขวนผนัง": "วางบนผนังหรือพื้นที่แสดงงาน",
    "ของรางวัล": "วางเป็นจุดเด่นของห้อง",
    "ของขวัญ": "วางมุมพื้นหรือโต๊ะโชว์",
    "ของตกแต่งพิเศษ": "วางเป็นของเด่นประจำห้อง",
  };
  return hints[category] ?? "เลือกใช้ในห้อง";
}

function isItemActive(item, roomStyle) {
  if (item.category === "พื้นหลัง") return roomStyle.wall === item.id;
  if (item.category === "กรอบรูป") return roomStyle.frame === item.id;
  if (item.category === "ป้ายชื่อ") return roomStyle.nameplate === item.id;
  if (decorCategories.includes(item.category)) {
    return (roomStyle.decorations ?? []).includes(item.id);
  }
  return false;
}

function matchesSearch(item, query) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return true;
  return [item.name, item.category, item.description, item.id]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(keyword));
}

export default function RoomEditPage({
  studentId,
  onNavigate,
  localArtworks = [],
  shopState,
  shopItemsForSale,
  roomStyle,
  onSetRoomItem,
  onSetRoomLayout,
  onSetRoomPlacement,
  onSetRoomPosition,
  onSetRoomScale,
  onResetRoomPositions,
  onResetRoomScales,
  onBringForward,
  onSendBackward,
  onBringToFront,
  onSendToBack,
  onResetRoomLayers,
  onToggleRoomLock,
  onUnlockAllRoomLocks,
  onToggleFeaturedArtwork,
  onClearRoomStyle,
}) {
  const [activeTab, setActiveTab] = useState("all");
  const [searchText, setSearchText] = useState("");
  const student = getStudentById(studentId || "s1");
  const info = getClassroomInfo(student.classroomId);
  const myArtworks = [...localArtworks.filter((artwork) => artwork.studentId === student.id), ...getArtworksByStudent(student.id)];
  const ownedItems = shopItemsForSale.filter((item) => (shopState?.purchased ?? []).includes(item.id));
  const activeItems = getActiveRoomItems(shopItemsForSale, roomStyle).filter((item) => decorCategories.includes(item.category));
  const selectedArtworkIds = roomStyle.featuredArtworks ?? [];

  const visibleOwnedItems = useMemo(() => (
    ownedItems
      .filter((item) => decorCategories.includes(item.category))
      .filter((item) => activeTab === "all" || item.category === activeTab)
      .filter((item) => matchesSearch(item, searchText))
  ), [ownedItems, activeTab, searchText]);

  const lockedItems = useMemo(() => (
    shopItemsForSale
      .filter((item) => decorCategories.includes(item.category))
      .filter((item) => !(shopState?.purchased ?? []).includes(item.id))
      .filter((item) => activeTab === "all" || item.category === activeTab)
      .filter((item) => matchesSearch(item, searchText))
  ), [shopItemsForSale, shopState, activeTab, searchText]);

  const activeTabInfo = categoryTabs.find((tab) => tab.id === activeTab) ?? categoryTabs[0];

  return (
    <main className="page room-edit-page-v2015 room-edit-page-v2016 room-edit-page-v2047 room-edit-page-v2083">
      <section className="room-edit-hero-v2015 room-edit-hero-v2047">
        <div className="breadcrumb-v202">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <button onClick={() => onNavigate({ page: "artist", studentId: student.id })}>ห้องศิลปิน</button>
          <span>›</span>
          <strong>แก้ไขห้อง</strong>
        </div>

        <div className="room-edit-hero-grid-v2015">
          <div>
            <span className="kicker">COMPACT ROOM EDITOR</span>
            <h1>แก้ไขห้องของ {student.artistName}</h1>
            <p>
              หน้าแก้ไขห้องแบบกระชับ: เลือกธีม เลือกผลงาน และจัดคลังของตกแต่งในกล่องเดียว
              เพื่อลดการหมุนล้อเมาส์ยาว ๆ
            </p>
          </div>

          <div className="room-edit-counter-v2015">
            <span>🧩</span>
            <strong>{activeItems.length}/6</strong>
            <small>ของในห้อง</small>
          </div>
        </div>
      </section>

      <section className="room-edit-layout-v2015 room-edit-layout-v2016 room-edit-layout-v2047 room-edit-layout-v2083">
        <article className="panel room-edit-preview-panel-v2015 room-edit-preview-panel-v2047 room-edit-preview-panel-v2083">
          <div className="panel-title-row-v201">
            <div>
              <span className="kicker">LIVE ROOM PREVIEW</span>
              <h2>ตัวอย่างห้องหลังตกแต่ง</h2>
            </div>
            <div className="room-edit-action-row-v2045 room-edit-action-row-v2046">
              <button className="mini-btn-v201" onClick={() => onResetRoomPositions(student.id)}>รีเซ็ตตำแหน่ง</button>
              <button className="mini-btn-v201" onClick={() => onResetRoomScales(student.id)}>รีเซ็ตขนาด</button>
              <button className="mini-btn-v201" onClick={() => onResetRoomLayers(student.id)}>รีเซ็ตชั้น</button>
              <button className="mini-btn-v201" onClick={() => onUnlockAllRoomLocks(student.id)}>ปลดล็อกทั้งหมด</button>
              <button className="mini-btn-v201" onClick={() => onClearRoomStyle(student.id)}>คืนค่าเริ่มต้น</button>
            </div>
          </div>

          <ArtistRoomScene
            student={student}
            roomStyle={roomStyle}
            artworks={myArtworks}
            shopItemsForSale={shopItemsForSale}
            mode="edit"
            onSetRoomPosition={onSetRoomPosition}
            onSetRoomScale={onSetRoomScale}
          />

          <div className="room-placement-guide-v2043 room-drag-guide-v2045 room-transform-guide-v2046 room-transform-guide-v2047">
            <span>🖱️ ลากของเพื่อย้าย</span>
            <span>⤡ ลากมุมเพื่อปรับขนาด</span>
            <span>▦ Snap เข้ากริด</span>
            <span>🧱 ปรับชั้นหน้า–หลังได้</span>
            <span>🔒 ล็อกของที่จัดเสร็จแล้ว</span>
          </div>

          <div className="active-room-items-v2015 active-room-items-v2042 active-room-items-v2047">
            <div className="compact-section-head-v2047">
              <h3>ไอเทมที่ใช้อยู่</h3>
              <small>{activeItems.length}/8 ชิ้น</small>
            </div>
            {activeItems.length ? (
              <div>
                {activeItems.map((item, index) => {
                  const position = getPositionForItem(roomStyle, item, index);
                  const layer = getLayerForItem(roomStyle, item, index);
                  const locked = isDecorationLocked(roomStyle, item.id);
                  return (
                    <article key={item.id} className={`active-room-item-card-v2044 active-room-item-card-v2045 active-room-item-card-v2047 active-room-item-card-v2048 active-room-item-card-v2057 ${locked ? "locked-v2057" : ""}`}>
                      <span>{item.image ? <img src={item.image} alt={item.name} /> : item.emoji}</span>
                      <strong>{locked ? "🔒 " : ""}{item.name}</strong>
                      <em>X {position.x} / Y {position.y} · {getScaleForItem(roomStyle, item)}% · ชั้น {layer}</em>
                      <div className="layer-controls-v2048 room-stability-controls-v2057">
                        <button type="button" onClick={() => onToggleRoomLock(student.id, item.id)} title={locked ? "ปลดล็อกของตกแต่ง" : "ล็อกของตกแต่ง"}>
                          {locked ? "ปลดล็อก" : "ล็อก"}
                        </button>
                        <button type="button" onClick={() => onBringToFront(student.id, item.id)} title="นำไปไว้หน้าสุด">หน้าสุด</button>
                        <button type="button" onClick={() => onBringForward(student.id, item.id)} title="ขยับมาข้างหน้า">หน้า +</button>
                        <button type="button" onClick={() => onSendBackward(student.id, item.id)} title="ขยับไปข้างหลัง">หลัง -</button>
                        <button type="button" onClick={() => onSendToBack(student.id, item.id)} title="ส่งไปไว้หลังสุด">หลังสุด</button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p>ยังไม่ได้เลือกของตกแต่งจากคลัง</p>
            )}
          </div>
        </article>

        <aside className="room-edit-items-v2015 room-edit-items-v2047">
          <details className="panel compact-panel-v2047 room-theme-compact-v2047" open>
            <summary>
              <span>
                <b>เลือกธีมห้อง</b>
                <small>{roomLayouts.find((layout) => layout.id === roomStyle.layout)?.name ?? "คลาสสิกอบอุ่น"}</small>
              </span>
              <em>เปิด/ปิด</em>
            </summary>
            <div className="room-layout-grid-v2016 room-layout-grid-v2047">
              {roomLayouts.map((layout) => (
                <button
                  key={layout.id}
                  className={roomStyle.layout === layout.id ? "active" : ""}
                  onClick={() => onSetRoomLayout(student.id, layout.id)}
                >
                  <img src={layout.image} alt={layout.name} />
                  <strong>{layout.emoji} {layout.name}</strong>
                </button>
              ))}
            </div>
          </details>

          <details className="panel compact-panel-v2047 featured-art-compact-v2047">
            <summary>
              <span>
                <b>เลือกผลงานขึ้นผนัง</b>
                <small>เลือก {selectedArtworkIds.length}/3 ผลงาน</small>
              </span>
              <em>เปิด/ปิด</em>
            </summary>
            {myArtworks.length ? (
              <div className="featured-art-grid-v2016 featured-art-grid-v2047">
                {myArtworks.map((artwork) => {
                  const selected = selectedArtworkIds.includes(artwork.id);
                  return (
                    <button
                      key={artwork.id}
                      className={selected ? "selected" : ""}
                      onClick={() => onToggleFeaturedArtwork(student.id, artwork.id)}
                    >
                      <div>
                        {artwork.imageDataUrl ? <img src={artwork.imageDataUrl} alt={artwork.title} /> : <span>{artwork.emoji}</span>}
                      </div>
                      <strong>{artwork.title}</strong>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="empty-room-items-v2015">
                <span>🖼️</span>
                <strong>ยังไม่มีผลงาน</strong>
                <button onClick={() => onNavigate({ page: "upload" })}>อัปโหลดผลงาน</button>
              </div>
            )}
          </details>

          <section className="panel compact-panel-v2047 inventory-panel-v2047">
            <div className="compact-section-head-v2047">
              <div>
                <span className="kicker">DECOR INVENTORY</span>
                <h2>คลังของตกแต่ง</h2>
                <small>{activeTabInfo.id === "all" ? "แสดงของทั้งหมดที่แลกแล้ว" : getCategoryHint(activeTabInfo.id)}</small>
              </div>
              <small className="room-item-count-v2015">{visibleOwnedItems.length} ชิ้น</small>
            </div>

            <div className="inventory-search-v2047">
              <input
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="ค้นหาของตกแต่ง..."
              />
            </div>

            <div className="inventory-tabs-v2047">
              {categoryTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={activeTab === tab.id ? "active" : ""}
                  onClick={() => setActiveTab(tab.id)}
                  title={tab.label}
                >
                  {tab.short}
                </button>
              ))}
            </div>

            {visibleOwnedItems.length ? (
              <div className="room-item-grid-v2015 room-item-grid-v2047">
                {visibleOwnedItems.map((item) => (
                  <button
                    key={item.id}
                    className={isItemActive(item, roomStyle) ? "active" : ""}
                    onClick={() => onSetRoomItem(student.id, item)}
                  >
                    <span className="room-inventory-art-v2042 room-inventory-art-v2047">
                      {item.image ? <img src={item.image} alt={item.name} /> : item.emoji}
                    </span>
                    <strong>{item.name}</strong>
                    <small>{isItemActive(item, roomStyle) ? "วางแล้ว" : "กดเพื่อวาง"}</small>
                  </button>
                ))}
              </div>
            ) : (
              <div className="empty-room-items-v2015 empty-inventory-v2047">
                <span>🧺</span>
                <strong>ยังไม่มีของในหมวดนี้</strong>
                <button onClick={() => onNavigate({ page: "shop" })}>ไปแลกที่ร้านครูทิว</button>
              </div>
            )}

            {lockedItems.length > 0 && (
              <details className="locked-items-v2015 locked-items-v2047">
                <summary>ดูของที่ยังไม่ได้แลก ({lockedItems.length})</summary>
                <div>
                  {lockedItems.slice(0, 8).map((item) => (
                    <article key={item.id}>
                      <span className="locked-item-art-v2042">{item.image ? <img src={item.image} alt={item.name} /> : item.emoji}</span>
                      <strong>{item.name}</strong>
                      <small>🪙 {item.price} แต้ม</small>
                    </article>
                  ))}
                </div>
              </details>
            )}
          </section>
        </aside>
      </section>
    </main>
  );
}
