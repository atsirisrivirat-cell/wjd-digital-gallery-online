const STORAGE_KEY = "wjd-gallery-shop-v207";

export function loadShopState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { purchased: [], spentPoints: 0, history: [] };
  } catch (error) {
    console.warn("loadShopState error", error);
    return { purchased: [], spentPoints: 0, history: [] };
  }
}

export function saveShopState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("saveShopState error", error);
  }
}

export function getEngagementPoints(engagements = {}) {
  return Object.values(engagements).reduce((sum, item) => sum + (item?.points ?? 0), 0);
}

export function getAvailablePoints({ engagements = {}, missionState, shopState, starterPoints = 120 }) {
  const missionPoints = missionState?.points ?? 0;
  return starterPoints + getEngagementPoints(engagements) + missionPoints - (shopState?.spentPoints ?? 0);
}

export function buyShopItem({ item, shopState, availablePoints }) {
  if (!item) return { ok: false, message: "ไม่พบสินค้า", state: shopState };
  if ((shopState?.purchased ?? []).includes(item.id)) {
    return { ok: false, message: "แลกไอเทมนี้ไปแล้ว", state: shopState };
  }
  if (availablePoints < item.price) {
    return { ok: false, message: "แต้มยังไม่พอสำหรับแลกไอเทมนี้", state: shopState };
  }

  const nextState = {
    purchased: [...(shopState?.purchased ?? []), item.id],
    spentPoints: (shopState?.spentPoints ?? 0) + item.price,
    history: [
      {
        id: `history-${Date.now()}`,
        itemId: item.id,
        name: item.name,
        emoji: item.emoji,
        price: item.price,
        createdAt: new Date().toISOString(),
      },
      ...(shopState?.history ?? []),
    ],
  };

  return { ok: true, message: `แลก ${item.name} สำเร็จ`, state: nextState };
}

export function isPurchased(shopState, itemId) {
  return (shopState?.purchased ?? []).includes(itemId);
}
