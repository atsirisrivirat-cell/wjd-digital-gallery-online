const STORAGE_KEY = "wjd-gallery-room-style-v2016";

export const roomLayouts = [
  {
    id: "classic-warm",
    name: "คลาสสิกอบอุ่น",
    emoji: "🏛️",
    image: "/assets/room-themes/classic-warm.png",
    description: "ห้องไม้โทนอุ่นแบบแกลเลอรี่คลาสสิก",
  },
  {
    id: "fantasy-day",
    name: "แฟนตาซีกลางวัน",
    emoji: "✨",
    image: "/assets/room-themes/fantasy-day.png",
    description: "ห้องแฟนตาซีสว่าง โทนเขียวทอง หรูหรา",
  },
  {
    id: "modern-bright",
    name: "สตูดิโอสว่าง",
    emoji: "☀️",
    image: "/assets/room-themes/modern-bright.png",
    description: "ห้องสตูดิโอร่วมสมัย แสงธรรมชาติสะอาดตา",
  },
  {
    id: "nature-green",
    name: "ธรรมชาติสีเขียว",
    emoji: "🌿",
    image: "/assets/room-themes/nature-green.png",
    description: "ห้องสวนในร่ม บรรยากาศสดชื่น",
  },
];

export const defaultRoomStyle = {
  wall: "default",
  frame: "default",
  nameplate: "default",
  decorations: [],
  decorationPlacements: {},
  decorationPositions: {},
  decorationScales: {},
  decorationLayers: {},
  decorationLocks: {},
  featuredArtworks: [],
  layout: "classic-warm",
};

export function loadRoomStyleState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const legacyRaw = localStorage.getItem("wjd-gallery-room-style-v2015");
    return raw ? JSON.parse(raw) : (legacyRaw ? JSON.parse(legacyRaw) : {});
  } catch (error) {
    console.warn("loadRoomStyleState error", error);
    return {};
  }
}

export function saveRoomStyleState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("saveRoomStyleState error", error);
  }
}

export function normalizeRoomStyle(style = {}) {
  return {
    ...defaultRoomStyle,
    ...style,
    decorations: Array.isArray(style.decorations) ? style.decorations : [],
    decorationPlacements: style.decorationPlacements && typeof style.decorationPlacements === "object" ? style.decorationPlacements : {},
    decorationPositions: style.decorationPositions && typeof style.decorationPositions === "object" ? style.decorationPositions : {},
    decorationScales: style.decorationScales && typeof style.decorationScales === "object" ? style.decorationScales : {},
    decorationLayers: style.decorationLayers && typeof style.decorationLayers === "object" ? style.decorationLayers : {},
    decorationLocks: style.decorationLocks && typeof style.decorationLocks === "object" ? style.decorationLocks : {},
    featuredArtworks: Array.isArray(style.featuredArtworks) ? style.featuredArtworks : [],
    layout: style.layout || "classic-warm",
  };
}


export function getRoomLayout(layoutId) {
  return roomLayouts.find((layout) => layout.id === layoutId) ?? roomLayouts[0];
}

export function getStudentRoomStyle(state, studentId) {
  return normalizeRoomStyle(state?.[studentId] ?? {});
}

export function setRoomStyleItem(state, studentId, item) {
  const current = getStudentRoomStyle(state, studentId);
  let nextStyle = { ...current };

  if (item.category === "พื้นหลัง") nextStyle.wall = item.id;
  if (item.category === "กรอบรูป") nextStyle.frame = item.id;
  if (item.category === "ป้ายชื่อ") nextStyle.nameplate = item.id;

  const decorCategories = ["ของตกแต่ง", "ของขวัญ", "เฟอร์นิเจอร์", "ต้นไม้และของพื้น", "ของแขวนผนัง", "ของรางวัล", "ของตกแต่งพิเศษ"];
  if (decorCategories.includes(item.category)) {
    const exists = current.decorations.includes(item.id);
    if (exists) {
      nextStyle.decorations = current.decorations.filter((id) => id !== item.id);
      const { [item.id]: _removedPlacement, ...remainingPlacements } = current.decorationPlacements ?? {};
      const { [item.id]: _removedPosition, ...remainingPositions } = current.decorationPositions ?? {};
      const { [item.id]: _removedScale, ...remainingScales } = current.decorationScales ?? {};
      const { [item.id]: _removedLayer, ...remainingLayers } = current.decorationLayers ?? {};
      const { [item.id]: _removedLock, ...remainingLocks } = current.decorationLocks ?? {};
      nextStyle.decorationPlacements = remainingPlacements;
      nextStyle.decorationPositions = remainingPositions;
      nextStyle.decorationScales = remainingScales;
      nextStyle.decorationLayers = remainingLayers;
      nextStyle.decorationLocks = remainingLocks;
    } else {
      nextStyle.decorations = [...current.decorations, item.id].slice(-6);
      nextStyle.decorationPlacements = {
        ...(current.decorationPlacements ?? {}),
        [item.id]: getDefaultPlacementForCategory(item.category),
      };
      nextStyle.decorationPositions = {
        ...(current.decorationPositions ?? {}),
        [item.id]: getDefaultPositionForCategory(item.category, nextStyle.decorations.length - 1),
      };
      nextStyle.decorationScales = {
        ...(current.decorationScales ?? {}),
        [item.id]: getDefaultScaleForCategory(item.category),
      };
      nextStyle.decorationLayers = {
        ...(current.decorationLayers ?? {}),
        [item.id]: getNextLayerValue(current),
      };
    }
  }

  return { ...state, [studentId]: nextStyle };
}



export function snapToGridPercent(value, gridSize = 5) {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return 50;
  return Math.max(0, Math.min(100, Math.round(numericValue / gridSize) * gridSize));
}

export function clampRoomPositionPercent(value, min = 8, max = 92, gridSize = 5) {
  const snapped = snapToGridPercent(value, gridSize);
  return Math.max(min, Math.min(max, snapped));
}

export function sanitizeRoomPosition(position = {}) {
  return {
    x: clampRoomPositionPercent(position?.x),
    y: clampRoomPositionPercent(position?.y),
  };
}

export function snapScaleValue(value, step = 5) {
  const numericValue = Number(value);
  if (!Number.isFinite(numericValue)) return 100;
  return Math.max(40, Math.min(220, Math.round(numericValue / step) * step));
}

export function getDefaultScaleForCategory(category = "") {
  if (category === "เฟอร์นิเจอร์") return 115;
  if (category === "ต้นไม้และของพื้น") return 105;
  if (category === "ของแขวนผนัง") return 90;
  if (category === "ของรางวัล") return 100;
  if (category === "ของตกแต่งพิเศษ") return 110;
  return 100;
}

export function getDefaultPositionForCategory(category = "", index = 0) {
  const floorPresets = [
    { x: 14, y: 78 },
    { x: 82, y: 78 },
    { x: 32, y: 80 },
    { x: 68, y: 80 },
    { x: 50, y: 82 },
    { x: 22, y: 68 },
  ];
  const wallPresets = [
    { x: 18, y: 34 },
    { x: 82, y: 34 },
    { x: 32, y: 30 },
    { x: 68, y: 30 },
    { x: 50, y: 28 },
    { x: 24, y: 46 },
  ];
  const presets = category === "ของแขวนผนัง" ? wallPresets : floorPresets;
  const preset = presets[index % presets.length];
  return {
    x: clampRoomPositionPercent(preset.x),
    y: clampRoomPositionPercent(preset.y),
  };
}

export function getPositionForItem(roomStyle, item, index = 0) {
  const style = normalizeRoomStyle(roomStyle);
  const saved = style.decorationPositions?.[item?.id];
  if (saved && Number.isFinite(Number(saved.x)) && Number.isFinite(Number(saved.y))) {
    return sanitizeRoomPosition(saved);
  }
  return getDefaultPositionForCategory(item?.category, index);
}

export function isDecorationLocked(roomStyle, itemId) {
  const style = normalizeRoomStyle(roomStyle);
  return Boolean(style.decorationLocks?.[itemId]);
}

export function setRoomDecorationPosition(state, studentId, itemId, position) {
  const current = getStudentRoomStyle(state, studentId);
  if (isDecorationLocked(current, itemId)) return state;
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationPositions: {
        ...(current.decorationPositions ?? {}),
        [itemId]: sanitizeRoomPosition(position),
      },
    },
  };
}

export function getScaleForItem(roomStyle, item) {
  const style = normalizeRoomStyle(roomStyle);
  return snapScaleValue(style.decorationScales?.[item?.id] ?? getDefaultScaleForCategory(item?.category));
}

export function setRoomDecorationScale(state, studentId, itemId, scale) {
  const current = getStudentRoomStyle(state, studentId);
  if (isDecorationLocked(current, itemId)) return state;
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationScales: {
        ...(current.decorationScales ?? {}),
        [itemId]: snapScaleValue(scale),
      },
    },
  };
}

export function resetRoomDecorationPositions(state, studentId) {
  const current = getStudentRoomStyle(state, studentId);
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationPositions: {},
    },
  };
}

export function resetRoomDecorationScales(state, studentId) {
  const current = getStudentRoomStyle(state, studentId);
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationScales: {},
    },
  };
}


export const roomPlacementOptions = [
  { id: "floor-left", name: "พื้นซ้าย", emoji: "↙️", description: "มุมพื้นด้านซ้าย" },
  { id: "floor-center", name: "พื้นกลาง", emoji: "⬇️", description: "พื้นกลางห้อง" },
  { id: "floor-right", name: "พื้นขวา", emoji: "↘️", description: "มุมพื้นด้านขวา" },
  { id: "wall-left", name: "ผนังซ้าย", emoji: "↖️", description: "ผนังด้านซ้าย" },
  { id: "wall-center", name: "ผนังกลาง", emoji: "⬆️", description: "ผนังกลาง" },
  { id: "wall-right", name: "ผนังขวา", emoji: "↗️", description: "ผนังด้านขวา" },
];

export function getDefaultPlacementForCategory(category = "") {
  if (category === "ของแขวนผนัง") return "wall-left";
  if (category === "เฟอร์นิเจอร์") return "floor-center";
  if (category === "ต้นไม้และของพื้น") return "floor-left";
  if (category === "ของรางวัล") return "floor-right";
  if (category === "ของตกแต่งพิเศษ") return "floor-center";
  return "floor-right";
}

export function getPlacementForItem(roomStyle, item) {
  const style = normalizeRoomStyle(roomStyle);
  return style.decorationPlacements?.[item?.id] || getDefaultPlacementForCategory(item?.category);
}

export function setRoomDecorationPlacement(state, studentId, itemId, placementId) {
  const current = getStudentRoomStyle(state, studentId);
  const safePlacement = roomPlacementOptions.some((option) => option.id === placementId)
    ? placementId
    : "floor-center";

  return {
    ...state,
    [studentId]: {
      ...current,
      decorationPlacements: {
        ...(current.decorationPlacements ?? {}),
        [itemId]: safePlacement,
      },
    },
  };
}


export function toggleFeaturedArtwork(state, studentId, artworkId) {
  const current = getStudentRoomStyle(state, studentId);
  const exists = current.featuredArtworks.includes(artworkId);
  const nextFeatured = exists
    ? current.featuredArtworks.filter((id) => id !== artworkId)
    : [...current.featuredArtworks, artworkId].slice(-3);

  return {
    ...state,
    [studentId]: { ...current, featuredArtworks: nextFeatured },
  };
}

export function setRoomLayout(state, studentId, layoutId) {
  const current = getStudentRoomStyle(state, studentId);
  return {
    ...state,
    [studentId]: { ...current, layout: layoutId || "classic-warm" },
  };
}

export function clearStudentRoomStyle(state, studentId) {
  return { ...state, [studentId]: defaultRoomStyle };
}

export function getRoomStyleClasses(roomStyle) {
  const style = normalizeRoomStyle(roomStyle);
  return [
    style.wall !== "default" ? `room-wall-${style.wall}` : "",
    style.frame !== "default" ? `room-frame-${style.frame}` : "",
    style.nameplate !== "default" ? `room-nameplate-${style.nameplate}` : "",
    style.layout ? `room-layout-${style.layout}` : "",
  ].filter(Boolean).join(" ");
}


export function getLayerForItem(roomStyle, item, index = 0) {
  const style = normalizeRoomStyle(roomStyle);
  const saved = Number(style.decorationLayers?.[item?.id]);
  if (Number.isFinite(saved)) return Math.max(1, Math.min(99, Math.round(saved)));
  return 10 + index;
}

export function getNextLayerValue(roomStyle) {
  const style = normalizeRoomStyle(roomStyle);
  const values = Object.values(style.decorationLayers ?? {})
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value));
  const currentMax = values.length ? Math.max(...values) : 10;
  return Math.max(1, Math.min(99, currentMax + 1));
}

function setItemLayer(state, studentId, itemId, layer) {
  const current = getStudentRoomStyle(state, studentId);
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationLayers: {
        ...(current.decorationLayers ?? {}),
        [itemId]: Math.max(1, Math.min(99, Math.round(Number(layer) || 10))),
      },
    },
  };
}

export function bringDecorationForward(state, studentId, itemId) {
  const current = getStudentRoomStyle(state, studentId);
  const currentLayer = Number(current.decorationLayers?.[itemId] ?? 10);
  return setItemLayer(state, studentId, itemId, currentLayer + 1);
}

export function sendDecorationBackward(state, studentId, itemId) {
  const current = getStudentRoomStyle(state, studentId);
  const currentLayer = Number(current.decorationLayers?.[itemId] ?? 10);
  return setItemLayer(state, studentId, itemId, currentLayer - 1);
}

export function bringDecorationToFront(state, studentId, itemId) {
  const current = getStudentRoomStyle(state, studentId);
  return setItemLayer(state, studentId, itemId, getNextLayerValue(current));
}

export function sendDecorationToBack(state, studentId, itemId) {
  return setItemLayer(state, studentId, itemId, 1);
}

export function resetRoomDecorationLayers(state, studentId) {
  const current = getStudentRoomStyle(state, studentId);
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationLayers: {},
    },
  };
}



export function toggleRoomDecorationLock(state, studentId, itemId) {
  const current = getStudentRoomStyle(state, studentId);
  const currentlyLocked = Boolean(current.decorationLocks?.[itemId]);
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationLocks: {
        ...(current.decorationLocks ?? {}),
        [itemId]: !currentlyLocked,
      },
    },
  };
}

export function unlockAllRoomDecorations(state, studentId) {
  const current = getStudentRoomStyle(state, studentId);
  return {
    ...state,
    [studentId]: {
      ...current,
      decorationLocks: {},
    },
  };
}


export function getActiveRoomItems(shopItems, roomStyle) {
  const style = normalizeRoomStyle(roomStyle);
  return shopItems.filter((item) => {
    if (item.id === style.wall) return true;
    if (item.id === style.frame) return true;
    if (item.id === style.nameplate) return true;
    if ((style.decorations ?? []).includes(item.id)) return true;
    return false;
  });
}

export function getFeaturedArtworkObjects(artworks, roomStyle) {
  const style = normalizeRoomStyle(roomStyle);
  const selected = style.featuredArtworks
    .map((artworkId) => artworks.find((artwork) => artwork.id === artworkId))
    .filter(Boolean);

  return selected.length ? selected : artworks.slice(0, 3);
}
