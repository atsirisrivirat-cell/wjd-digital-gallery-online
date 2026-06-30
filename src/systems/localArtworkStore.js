const STORAGE_KEY = "wjd-gallery-local-artworks-v205";

export function loadLocalArtworks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.warn("loadLocalArtworks error", error);
    return [];
  }
}

export function saveLocalArtworks(artworks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(artworks));
  } catch (error) {
    console.warn("saveLocalArtworks error", error);
  }
}

export function createLocalArtwork(form) {
  return {
    id: `local-${Date.now()}`,
    studentId: form.studentId,
    classroomId: form.classroomId,
    title: form.title?.trim() || "ผลงานไม่มีชื่อ",
    technique: form.technique?.trim() || "เทคนิคไม่ระบุ",
    description: form.description?.trim() || "",
    emoji: form.emoji || "🖼️",
    imageDataUrl: form.imageDataUrl || "",
    sourceType: "local",
    uploadMeta: form.uploadMeta ?? null,
    stars: "0.0",
    votes: 0,
    gifts: 0,
    createdAt: new Date().toISOString(),
    isLocal: true,
  };
}

export function canDeleteArtwork({ artwork, currentUser }) {
  if (!artwork) return false;
  if (currentUser?.role === "teacher") return true;
  return currentUser?.role === "student" && artwork.studentId === currentUser.studentId;
}
