// v2.0.98 — Image Compression Policy
// หมายเหตุ: เวอร์ชันนี้เป็นนโยบาย/โครงเตรียมพร้อม ยังไม่บีบอัดไฟล์จริงใน browser แบบ production

export const imageCompressionPolicy = {
  version: "2.0.98",
  format: "webp",
  maxWidth: 1600,
  targetKB: {
    min: 400,
    max: 500,
  },
  ranges: {
    normal: { min: 350, max: 450 },
    detailed: { min: 500, max: 600 },
    specialMax: 700,
  },
  uploadSourceMaxMB: 5,
  notes: [
    "ใช้ WebP เป็นหลักก่อนอัปโหลดออนไลน์",
    "ลดความกว้างด้านยาวสุดให้ไม่เกิน 1600px",
    "ตั้งเป้า 400–500 KB ต่อรูปเพื่อรักษาคุณภาพงานศิลปะ",
    "รูปที่รายละเอียดเยอะยอมให้ประมาณ 500–600 KB",
    "รูปพิเศษมากไม่ควรเกิน 700 KB",
  ],
};

export function summarizeImageCompressionPolicy() {
  return `WebP · max ${imageCompressionPolicy.maxWidth}px · target ${imageCompressionPolicy.targetKB.min}-${imageCompressionPolicy.targetKB.max} KB`;
}
