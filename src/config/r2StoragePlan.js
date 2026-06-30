// v2.1.4 — Cloudflare R2 Storage Plan
// ยังไม่เชื่อม R2 จริง ใช้เป็น config/เอกสารเตรียม Online Phase

export const r2StoragePlanV214 = {
  version: "2.1.4",
  bucket: "wjd-digital-gallery",
  paths: {
    artworks: "/artworks/{academicYear}/{gradeId}/{classroomId}/{studentId}/{artworkId}.webp",
    avatars: "/avatars/{studentId}/avatar.webp",
    rooms: "/rooms/{academicYear}/{studentId}/cover.webp",
    portfolio: "/portfolio/{academicYear}/{classroomId}/{studentId}/portfolio.pdf",
    signature: "/system/signatures/atsiri-signature.png",
    shopItems: "/system/shop/items/{itemId}.webp",
    roomLayouts: "/system/room-layouts/{layoutId}.webp",
    badges: "/system/badges/{badgeId}.webp",
    archive: "/archive/{graduationYear}/{classroomId}/{studentId}/",
  },
  publicStrategy: "Public read for approved gallery images; private/signed for pending or archive files",
};

export function buildArtworkStoragePath({ academicYear, gradeId, classroomId, studentId, artworkId }) {
  return `/artworks/${academicYear}/${gradeId}/${classroomId}/${studentId}/${artworkId}.webp`;
}
