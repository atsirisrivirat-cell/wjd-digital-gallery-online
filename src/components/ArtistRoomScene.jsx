import React, { useState } from "react";
import { clampRoomPositionPercent, getActiveRoomItems, getFeaturedArtworkObjects, getLayerForItem, getPositionForItem, getRoomLayout, getRoomStyleClasses, getScaleForItem, isDecorationLocked, normalizeRoomStyle, snapScaleValue } from "../systems/localRoomStyleStore.js";

function getDecorationPlacementClass(item) {
  const category = item?.category ?? "";
  if (category === "เฟอร์นิเจอร์") return "room-decor-furniture-v2043";
  if (category === "ต้นไม้และของพื้น") return "room-decor-floor-v2043";
  if (category === "ของแขวนผนัง") return "room-decor-wall-v2043";
  if (category === "ของรางวัล") return "room-decor-trophy-v2043";
  if (category === "ของขวัญ") return "room-decor-gift-v2043";
  if (category === "ของตกแต่งพิเศษ") return "room-decor-special-v2043";
  return "room-decor-general-v2043";
}

function RoomItemSprite({
  item,
  index,
  roomStyle,
  mode,
  onSetRoomPosition,
  onSetRoomScale,
  studentId,
  selected,
  onSelect,
}) {
  const placementClass = getDecorationPlacementClass(item);
  const position = getPositionForItem(roomStyle, item, index);
  const scale = getScaleForItem(roomStyle, item);
  const layer = getLayerForItem(roomStyle, item, index);
  const locked = isDecorationLocked(roomStyle, item.id);
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const className = `room-decoration-v204 decor-slot-v2015 room-decor-item-v2042 room-decor-item-v2043 room-decor-item-v2045 room-decor-item-v2046 room-decor-item-v2057 ${placementClass} ${dragging ? "dragging" : ""} ${resizing ? "resizing" : ""} ${selected ? "selected" : ""} ${locked ? "locked-v2057" : ""}`;

  function startDrag(event) {
    if (mode !== "edit" || !onSetRoomPosition || locked) return;
    if (event.target.closest(".decor-transform-handle-v2046")) return;
    event.preventDefault();
    event.stopPropagation();
    onSelect?.(item.id);
    const sceneElement = event.currentTarget.closest(".artist-room-scene-v2041");
    if (!sceneElement) return;

    setDragging(true);
    const rect = sceneElement.getBoundingClientRect();

    function updateFromPointer(pointerEvent) {
      const clientX = pointerEvent.clientX ?? pointerEvent.touches?.[0]?.clientX;
      const clientY = pointerEvent.clientY ?? pointerEvent.touches?.[0]?.clientY;
      if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return;

      const rawX = ((clientX - rect.left) / rect.width) * 100;
      const rawY = ((clientY - rect.top) / rect.height) * 100;
      const nextPosition = {
        x: clampRoomPositionPercent(rawX),
        y: clampRoomPositionPercent(rawY),
      };
      onSetRoomPosition(studentId, item.id, nextPosition);
    }

    function onMove(moveEvent) {
      updateFromPointer(moveEvent);
    }

    function onUp(upEvent) {
      updateFromPointer(upEvent);
      setDragging(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
  }

  function startResize(event) {
    if (mode !== "edit" || !onSetRoomScale || locked) return;
    event.preventDefault();
    event.stopPropagation();
    onSelect?.(item.id);
    setResizing(true);
    const startX = event.clientX;
    const startY = event.clientY;
    const startScale = scale;

    function onMove(moveEvent) {
      const delta = (moveEvent.clientX - startX) + (moveEvent.clientY - startY);
      const nextScale = snapScaleValue(startScale + delta * 0.4, 5);
      onSetRoomScale(studentId, item.id, nextScale);
    }

    function onUp() {
      setResizing(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp, { once: true });
  }

  const style = {
    left: `${position.x}%`,
    top: `${position.y}%`,
    "--decor-scale": `${scale / 100}`,
    "--decor-layer": layer,
  };

  return (
    <div
      className={className}
      style={style}
      title={mode === "edit" ? (locked ? `${item.name} — ล็อกตำแหน่งแล้ว` : `${item.name} — ลากเพื่อย้าย / ลากมุมเพื่อปรับขนาด`) : item.name}
      onPointerDown={startDrag}
      onClick={(event) => {
        event.stopPropagation();
        onSelect?.(item.id);
      }}
    >
      {item?.image ? <img src={item.image} alt={item.name} draggable="false" /> : (item?.emoji ?? "🎁")}
      {mode === "edit" && selected ? (
        <>
          <div className="decor-transform-badge-v2046">{locked ? "🔒 " : ""}{scale}% · ชั้น {layer}</div>
          {!locked ? (
            <button type="button" className="decor-transform-handle-v2046" onPointerDown={startResize} title="ลากเพื่อปรับขนาด">
              ⤡
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}

function ArtworkFrame({ artwork, label, className = "", frameItem, onClick }) {
  return (
    <button
      type="button"
      className={`room-art-frame-v204 room-art-display-frame-v2016 room-art-frame-v2080 ${artwork ? "has-art-v2067" : "empty-frame-v2067"} ${artwork?.imageDataUrl ? "uploaded-art-v2067 uploaded-art-v2068" : ""} ${className}`}
      onClick={() => artwork && onClick?.(artwork)}
      title={artwork?.title ?? label}
    >
      {artwork?.imageDataUrl ? (
        <>
          <img className="room-uploaded-wall-image-v2068" src={artwork.imageDataUrl} alt={artwork.title} />
          <small className="room-uploaded-wall-label-v2068">{artwork.title}</small>
        </>
      ) : artwork ? (
        <>
          <div className="room-artwork-thumb-v2016">
            <span>{artwork.emoji}</span>
          </div>
          <small>{artwork.title}</small>
        </>
      ) : (
        <>
          <span className="room-empty-art-v2016">{frameItem ? frameItem.emoji : "ART"}</span>
          <small>{label}</small>
        </>
      )}
    </button>
  );
}

export default function ArtistRoomScene({
  student,
  roomStyle,
  artworks = [],
  shopItemsForSale = [],
  mode = "view",
  onOpenArtwork,
  onSetRoomPosition,
  onSetRoomScale,
}) {
  const style = normalizeRoomStyle(roomStyle);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const roomClasses = getRoomStyleClasses(style);
  const roomLayout = getRoomLayout(style.layout);
  const activeItems = getActiveRoomItems(shopItemsForSale, style);
  const frameItem = shopItemsForSale.find((item) => item.id === style.frame);
  const nameplateItem = shopItemsForSale.find((item) => item.id === style.nameplate);
  const decorCategories = ["ของตกแต่ง", "ของขวัญ", "เฟอร์นิเจอร์", "ต้นไม้และของพื้น", "ของแขวนผนัง", "ของรางวัล", "ของตกแต่งพิเศษ"];
  const activeDecorations = activeItems.filter((item) => decorCategories.includes(item.category));
  const featured = getFeaturedArtworkObjects(artworks, style);
  const decorations = activeDecorations.length ? activeDecorations : [];

  return (
    <div
      className={`artist-room-scene-v204 artist-room-scene-v2015 artist-room-scene-v2016 artist-room-scene-v2041 artist-room-scene-v2080 ${roomClasses} ${mode === "edit" ? "edit-mode" : ""}`}
      style={{ "--room-bg-image": `url(${roomLayout.image})` }}
      aria-label="ห้องศิลปินส่วนตัว"
      onClick={() => setSelectedItemId(null)}
    >
      {mode === "edit" && <div className="room-grid-overlay-v2045" aria-hidden="true" />}
      <div className="room-theme-label-v2041">{roomLayout.emoji} {roomLayout.name}</div>
      <div className="room-nameplate-v204">
        {nameplateItem ? `${nameplateItem.emoji} ${student.artistName}` : student.artistName}
      </div>

      <ArtworkFrame artwork={featured[0]} label="ผลงานเด่น" className="frame-main" frameItem={frameItem} onClick={onOpenArtwork} />
      <ArtworkFrame artwork={featured[1]} label="ผลงาน 2" className="frame-left" frameItem={frameItem} onClick={onOpenArtwork} />
      <ArtworkFrame artwork={featured[2]} label="ผลงาน 3" className="frame-right" frameItem={frameItem} onClick={onOpenArtwork} />

      {decorations.map((item, index) => (
        <RoomItemSprite
          key={item.id}
          item={item}
          index={index}
          roomStyle={style}
          mode={mode}
          studentId={student.id}
          onSetRoomPosition={onSetRoomPosition}
          onSetRoomScale={onSetRoomScale}
          selected={selectedItemId === item.id}
          onSelect={setSelectedItemId}
        />
      ))}
    </div>
  );
}
