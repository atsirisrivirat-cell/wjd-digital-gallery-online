export const grades = [
  { id: "m3", label: "ม.3", rooms: 8 },
  { id: "m4", label: "ม.4", rooms: 7 },
  { id: "m5", label: "ม.5", rooms: 7 },
  { id: "m6", label: "ม.6", rooms: 7 },
];

export const avatars = ["🎨","🖌️","🖼️","📷","🌟","🐱","🤖","🌸","🎭","✨"];

export const gradeThemes = {
  m3: { title: "โซนเริ่มต้นนักสร้างสรรค์", subtitle: "พื้นที่ทดลอง เรียนรู้ และกล้าสร้างงานศิลปะ", tone: "green", icon: "🌿" },
  m4: { title: "โซนพื้นฐานทัศนศิลป์", subtitle: "งานสี องค์ประกอบ และการออกแบบสร้างสรรค์", tone: "blue", icon: "🎨" },
  m5: { title: "โซนลัทธิศิลปะและ AI Remix", subtitle: "พื้นที่จัดแสดงงานทดลองแนวคิดและสไตล์ศิลปะ", tone: "purple", icon: "✨" },
  m6: { title: "โซนศิลปินรุ่นพี่", subtitle: "ภาพถ่าย มุมมอง และผลงานสะสมก่อนจบการศึกษา", tone: "orange", icon: "🏆" },
};

const roomEmojis = ["🖼️", "🎨", "🌈", "🏛️", "✨", "🖌️", "📷", "🌟"];
const roomSubtitles = [
  "ห้องจัดแสดงพลังสี",
  "ห้องศิลปินสร้างสรรค์",
  "ห้องนิทรรศการผลงานเด่น",
  "ห้องแรงบันดาลใจ",
  "ห้องทดลองสไตล์ศิลป์",
  "ห้องแกลเลอรี่แห่งจินตนาการ",
  "ห้องผลงานยอดนิยม",
  "ห้องศิลปินรุ่นใหม่",
];

export function getRooms(gradeId) {
  const grade = grades.find(g => g.id === gradeId);
  if (!grade) return [];
  const level = grade.label.replace("ม.", "");
  return Array.from({ length: grade.rooms }, (_, i) => ({
    id: `${gradeId}-${i + 1}`,
    gradeId,
    label: `ม.${level}/${i + 1}`,
    subtitle: roomSubtitles[i % roomSubtitles.length],
    artworkCount: 12 + i,
    artistCount: 34 + (i % 4),
    stars: 120 + i * 15,
    gifts: 18 + i * 3,
    latestCount: 2 + (i % 4),
    coverEmoji: roomEmojis[i % roomEmojis.length],
    highlight: i === 0 || i === 2 || i === 4,
  }));
}

export function getGradeSummary(gradeId) {
  const rooms = getRooms(gradeId);
  return rooms.reduce((summary, room) => ({
    artworks: summary.artworks + room.artworkCount,
    artists: summary.artists + room.artistCount,
    stars: summary.stars + room.stars,
    gifts: summary.gifts + room.gifts,
  }), { artworks: 0, artists: 0, stars: 0, gifts: 0 });
}

export const students = [
  { id: "s1", classroomId: "m5-1", name: "นักเรียนตัวอย่าง 01", artistName: "Pixel Artist", avatar: "🎨", points: 120 },
  { id: "s2", classroomId: "m5-1", name: "นักเรียนตัวอย่าง 02", artistName: "Color Dreamer", avatar: "🖌️", points: 95 },
  { id: "s3", classroomId: "m5-1", name: "นักเรียนตัวอย่าง 03", artistName: "Light Painter", avatar: "🌟", points: 150 },
  { id: "s4", classroomId: "m5-1", name: "นักเรียนตัวอย่าง 04", artistName: "Gallery Cat", avatar: "🐱", points: 80 },
  { id: "s5", classroomId: "m5-1", name: "นักเรียนตัวอย่าง 05", artistName: "Art Robot", avatar: "🤖", points: 110 },
  { id: "s6", classroomId: "m5-1", name: "นักเรียนตัวอย่าง 06", artistName: "Flower Brush", avatar: "🌸", points: 105 },
];

export const artworks = [
  { id: "a1", studentId: "s1", classroomId: "m5-1", title: "สีสันแห่งจินตนาการ", technique: "สีโปสเตอร์", emoji: "🌈", stars: 4.8, votes: 36, gifts: 8 },
  { id: "a2", studentId: "s2", classroomId: "m5-1", title: "เมืองแห่งแสง", technique: "สื่อผสม", emoji: "🏙️", stars: 4.6, votes: 24, gifts: 5 },
  { id: "a3", studentId: "s3", classroomId: "m5-1", title: "ดอกไม้ในฝัน", technique: "สีน้ำ", emoji: "🌸", stars: 4.9, votes: 41, gifts: 12 },
  { id: "a4", studentId: "s4", classroomId: "m5-1", title: "แมวศิลปิน", technique: "ดิจิทัลอาร์ต", emoji: "🐱", stars: 4.7, votes: 30, gifts: 7 },
  { id: "a5", studentId: "s5", classroomId: "m5-1", title: "หุ่นยนต์วาดฝัน", technique: "AI Remix", emoji: "🤖", stars: 4.5, votes: 19, gifts: 4 },
  { id: "a6", studentId: "s6", classroomId: "m5-1", title: "ทุ่งสีทอง", technique: "สีอะคริลิก", emoji: "🌾", stars: 4.4, votes: 18, gifts: 3 },
];

export const missions = [
  { id: "visit", title: "เยี่ยมชมผลงานเพื่อน 3 ชิ้น", reward: 10 },
  { id: "star", title: "ให้ดาวผลงานที่ชอบ 1 ชิ้น", reward: 5 },
  { id: "gift", title: "ให้ของขวัญศิลปิน 1 คน", reward: 12 },
];

export const portfolioRules = {
  pages: 2,
  page1: "คำนิยมครู + ชื่อครูผู้รับรอง + ลายเซ็นครู",
  page2: "ผลงานนักเรียน 4–6 รูป",
  minArtworks: 4,
  recommendedArtworks: 5,
  maxArtworks: 6,
};


export const homeStats = [
  { id: "artworks", label: "ผลงานจัดแสดง", value: "1,256", icon: "🎨" },
  { id: "artists", label: "ศิลปินนักเรียน", value: "642", icon: "🧑‍🎨" },
  { id: "rooms", label: "ห้องแกลเลอรี่", value: "29", icon: "🏛️" },
  { id: "stars", label: "ดาวที่มอบให้", value: "8,931", icon: "⭐" },
];

export const featuredRooms = [
  { id: "m5-1", label: "ม.5/1", subtitle: "ห้องศิลปินพลังสี", emoji: "🌈", artworks: 18, stars: 240 },
  { id: "m5-3", label: "ม.5/3", subtitle: "นิทรรศการ AI Remix", emoji: "🤖", artworks: 16, stars: 216 },
  { id: "m6-2", label: "ม.6/2", subtitle: "แสงเงาและมุมมอง", emoji: "🏙️", artworks: 14, stars: 198 },
];


const artistNames = [
  "Pixel Artist", "Color Dreamer", "Light Painter", "Gallery Cat", "Art Robot", "Flower Brush",
  "Sky Painter", "Golden Frame", "Little Monet", "Van Gogh Junior", "Line Master", "Soft Shadow"
];

const artworkTitles = [
  "สีสันแห่งจินตนาการ", "เมืองแห่งแสง", "ดอกไม้ในฝัน", "แมวศิลปิน", "หุ่นยนต์วาดฝัน", "ทุ่งสีทอง",
  "ห้องเรียนในฝัน", "เส้นสายและเงา", "โลกหลังฝน", "แสงอาทิตย์ยามเย็น", "ลายไทยสร้างสรรค์", "ภาพเหมือนความทรงจำ"
];

const artworkEmojis = ["🌈", "🏙️", "🌸", "🐱", "🤖", "🌾", "🏫", "✏️", "🌧️", "🌅", "🇹🇭", "🖼️"];
const techniques = ["สีโปสเตอร์", "สื่อผสม", "สีน้ำ", "ดิจิทัลอาร์ต", "AI Remix", "สีอะคริลิก", "ดินสอแรเงา", "ภาพพิมพ์"];

export function getStudentsByClassroom(classroomId) {
  const existing = students.filter((student) => student.classroomId === classroomId);
  if (existing.length) return existing;

  return Array.from({ length: 8 }, (_, index) => ({
    id: `s-${classroomId}-${index + 1}`,
    classroomId,
    name: `นักเรียนตัวอย่าง ${index + 1}`,
    artistName: artistNames[index % artistNames.length],
    avatar: avatars[index % avatars.length],
    points: 80 + index * 12,
  }));
}

export function getArtworksByClassroom(classroomId) {
  const existing = artworks.filter((artwork) => artwork.classroomId === classroomId);
  if (existing.length) return existing;

  const roomStudents = getStudentsByClassroom(classroomId);
  return Array.from({ length: 12 }, (_, index) => {
    const owner = roomStudents[index % roomStudents.length];
    return {
      id: `a-${classroomId}-${index + 1}`,
      studentId: owner.id,
      classroomId,
      title: artworkTitles[index % artworkTitles.length],
      technique: techniques[index % techniques.length],
      emoji: artworkEmojis[index % artworkEmojis.length],
      stars: (4.1 + (index % 8) * 0.1).toFixed(1),
      votes: 12 + index * 3,
      gifts: 2 + (index % 7),
    };
  });
}

export function getClassroomInfo(classroomId) {
  const [gradeId, roomNo] = classroomId.split("-");
  const grade = grades.find((item) => item.id === gradeId);
  const gradeLabel = grade?.label ?? gradeId.toUpperCase();
  return {
    id: classroomId,
    gradeId,
    roomNo,
    label: `${gradeLabel}/${roomNo}`,
  };
}


export const badgeList = [
  { id: "new-artist", name: "ศิลปินหน้าใหม่", emoji: "🎨" },
  { id: "star-collector", name: "นักสะสมดาว", emoji: "⭐" },
  { id: "room-decorator", name: "นักตกแต่งห้อง", emoji: "🏠" },
];

export const decorationItems = [
  { id: "wall-classic", name: "ผนังแกลเลอรี่คลาสสิก", type: "พื้นหลัง", emoji: "🏛️" },
  { id: "frame-gold", name: "กรอบทอง Pixel", type: "กรอบรูป", emoji: "🟨" },
  { id: "nameplate-star", name: "ป้ายชื่อดาวทอง", type: "ป้ายชื่อ", emoji: "⭐" },
  { id: "plant-art", name: "กระถางต้นไม้ศิลป์", type: "ของตกแต่ง", emoji: "🪴" },
  { id: "lamp-soft", name: "โคมไฟห้องศิลป์", type: "ของตกแต่ง", emoji: "💡" },
];

export const giftItems = [
  { id: "heart", name: "หัวใจศิลป์", emoji: "💖", count: 12 },
  { id: "brush", name: "พู่กันทอง", emoji: "🖌️", count: 5 },
  { id: "flower", name: "ดอกไม้กำลังใจ", emoji: "🌸", count: 8 },
  { id: "star", name: "ดาวทอง", emoji: "⭐", count: 15 },
];

export function getStudentById(studentId) {
  const found = students.find((student) => student.id === studentId);
  if (found) return found;

  const match = String(studentId ?? "").match(/^s-(.+)-(\d+)$/);
  if (match) {
    const classroomId = match[1];
    const index = Number(match[2]) - 1;
    return {
      id: studentId,
      classroomId,
      name: `นักเรียนตัวอย่าง ${index + 1}`,
      artistName: artistNames[index % artistNames.length],
      avatar: avatars[index % avatars.length],
      points: 80 + index * 12,
    };
  }

  return students[0];
}

export function getArtworksByStudent(studentId) {
  const direct = artworks.filter((artwork) => artwork.studentId === studentId);
  if (direct.length) return direct;

  const student = getStudentById(studentId);
  const classroomArtworks = getArtworksByClassroom(student.classroomId);
  return classroomArtworks.filter((artwork) => artwork.studentId === student.id);
}

export function getArtistStats(studentId) {
  const artistArtworks = getArtworksByStudent(studentId);
  const stars = artistArtworks.reduce((sum, artwork) => sum + Number(artwork.stars), 0).toFixed(1);
  const votes = artistArtworks.reduce((sum, artwork) => sum + artwork.votes, 0);
  const gifts = artistArtworks.reduce((sum, artwork) => sum + artwork.gifts, 0);

  return {
    artworkCount: artistArtworks.length,
    stars,
    votes,
    gifts,
    portfolioReady: Math.min(artistArtworks.length, portfolioRules.maxArtworks),
  };
}


export const shopItems = [
  {
    "id": "desk-wood",
    "name": "โต๊ะเขียนงานไม้",
    "category": "เฟอร์นิเจอร์",
    "price": 18,
    "description": "โต๊ะไม้พร้อมชั้นวางอุปกรณ์ศิลปะ",
    "image": "/assets/shop/items/desk-wood.png"
  },
  {
    "id": "chair-wood",
    "name": "เก้าอี้ไม้",
    "category": "เฟอร์นิเจอร์",
    "price": 10,
    "description": "เก้าอี้ไม้เรียบง่ายเข้ากับห้องศิลป์",
    "image": "/assets/shop/items/chair-wood.png"
  },
  {
    "id": "bookshelf-wood",
    "name": "ตู้หนังสือไม้",
    "category": "เฟอร์นิเจอร์",
    "price": 22,
    "description": "ตู้ไม้สำหรับวางหนังสือและของสะสม",
    "image": "/assets/shop/items/bookshelf-wood.png"
  },
  {
    "id": "easel-stand",
    "name": "ขาตั้งผ้าใบ",
    "category": "เฟอร์นิเจอร์",
    "price": 16,
    "description": "ขาตั้งวาดภาพสำหรับมุมศิลปิน",
    "image": "/assets/shop/items/easel-stand.png"
  },
  {
    "id": "round-table",
    "name": "โต๊ะกลมคลาสสิก",
    "category": "เฟอร์นิเจอร์",
    "price": 14,
    "description": "โต๊ะเล็กสำหรับวางของตกแต่ง",
    "image": "/assets/shop/items/round-table.png"
  },
  {
    "id": "floor-lamp",
    "name": "โคมไฟตั้งพื้น",
    "category": "ต้นไม้และของพื้น",
    "price": 15,
    "description": "โคมไฟเพิ่มแสงอบอุ่นให้ห้อง",
    "image": "/assets/shop/items/floor-lamp.png"
  },
  {
    "id": "sofa-cream",
    "name": "โซฟาครีม",
    "category": "เฟอร์นิเจอร์",
    "price": 24,
    "description": "โซฟานั่งพักในมุมชมผลงาน",
    "image": "/assets/shop/items/sofa-cream.png"
  },
  {
    "id": "beanbag-green",
    "name": "เบาะถั่วเขียว",
    "category": "เฟอร์นิเจอร์",
    "price": 14,
    "description": "เบาะนุ่มสำหรับมุมนั่งเล่น",
    "image": "/assets/shop/items/beanbag-green.png"
  },
  {
    "id": "cushion-orange",
    "name": "หมอนอิงส้ม",
    "category": "ต้นไม้และของพื้น",
    "price": 8,
    "description": "หมอนอิงเพิ่มสีสันให้ห้อง",
    "image": "/assets/shop/items/cushion-orange.png"
  },
  {
    "id": "cabinet-walnut",
    "name": "ตู้เก็บของวอลนัท",
    "category": "เฟอร์นิเจอร์",
    "price": 20,
    "description": "ตู้เก็บอุปกรณ์ศิลป์อย่างเป็นระเบียบ",
    "image": "/assets/shop/items/cabinet-walnut.png"
  },
  {
    "id": "curtain-cream",
    "name": "ม่านครีม",
    "category": "ของแขวนผนัง",
    "price": 12,
    "description": "ม่านสีครีมช่วยให้ห้องดูนุ่มนวล",
    "image": "/assets/shop/items/curtain-cream.png"
  },
  {
    "id": "window-arch",
    "name": "หน้าต่างโค้ง",
    "category": "ของแขวนผนัง",
    "price": 18,
    "description": "หน้าต่างโค้งแต่งฉากห้องให้ดูโปร่ง",
    "image": "/assets/shop/items/window-arch.png"
  },
  {
    "id": "pendant-lamp-green",
    "name": "โคมไฟแขวนเขียว",
    "category": "ของแขวนผนัง",
    "price": 15,
    "description": "โคมไฟแขวนสไตล์วินเทจ",
    "image": "/assets/shop/items/pendant-lamp-green.png"
  },
  {
    "id": "plant-large",
    "name": "กระถางใบใหญ่",
    "category": "ต้นไม้และของพื้น",
    "price": 9,
    "description": "ต้นไม้ใบใหญ่สร้างมุมสดชื่น",
    "image": "/assets/shop/items/plant-large.png"
  },
  {
    "id": "cactus-small",
    "name": "แคคตัสจิ๋ว",
    "category": "ต้นไม้และของพื้น",
    "price": 6,
    "description": "ต้นกระบองเพชรขนาดพกพา",
    "image": "/assets/shop/items/cactus-small.png"
  },
  {
    "id": "vase-blue-flowers",
    "name": "แจกันดอกไม้ฟ้า",
    "category": "ต้นไม้และของพื้น",
    "price": 11,
    "description": "แจกันดอกไม้เพิ่มความละมุน",
    "image": "/assets/shop/items/vase-blue-flowers.png"
  },
  {
    "id": "hanging-plant",
    "name": "กระถางแขวนเลื้อย",
    "category": "ของแขวนผนัง",
    "price": 10,
    "description": "ไม้แขวนเพิ่มความมีชีวิตชีวา",
    "image": "/assets/shop/items/hanging-plant.png"
  },
  {
    "id": "fern-fresh",
    "name": "เฟิร์นใบสด",
    "category": "ต้นไม้และของพื้น",
    "price": 9,
    "description": "เฟิร์นกระถางสำหรับมุมพักสายตา",
    "image": "/assets/shop/items/fern-fresh.png"
  },
  {
    "id": "succulent-set",
    "name": "ชุดไม้อวบน้ำ",
    "category": "ต้นไม้และของพื้น",
    "price": 8,
    "description": "เซตไม้อวบน้ำจิ๋วสามกระถาง",
    "image": "/assets/shop/items/succulent-set.png"
  },
  {
    "id": "lantern-glow",
    "name": "โคมไฟตะเกียง",
    "category": "ต้นไม้และของพื้น",
    "price": 13,
    "description": "ตะเกียงวางพื้นให้แสงอุ่น",
    "image": "/assets/shop/items/lantern-glow.png"
  },
  {
    "id": "trophy-gold",
    "name": "ถ้วยรางวัลทอง",
    "category": "ของรางวัล",
    "price": 20,
    "description": "ถ้วยรางวัลสำหรับโชว์ความภูมิใจ",
    "image": "/assets/shop/items/trophy-gold.png"
  },
  {
    "id": "statue-art",
    "name": "รูปปั้นศิลป์",
    "category": "ของรางวัล",
    "price": 18,
    "description": "รูปปั้นสไตล์พิพิธภัณฑ์สำหรับมุมคลาสสิก",
    "image": "/assets/shop/items/statue-art.png"
  },
  {
    "id": "gift-box-set",
    "name": "กล่องของขวัญชุดใหญ่",
    "category": "ของขวัญ",
    "price": 14,
    "description": "กล่องของขวัญสำหรับส่งต่อกำลังใจ",
    "image": "/assets/shop/items/gift-box-set.png"
  },
  {
    "id": "cat-doll",
    "name": "ตุ๊กตาแมวน้อย",
    "category": "ของตกแต่งพิเศษ",
    "price": 12,
    "description": "ตุ๊กตาแมวเพิ่มความน่ารักให้ห้อง",
    "image": "/assets/shop/items/cat-doll.png"
  },
  {
    "id": "star-lamp",
    "name": "โคมดาว",
    "category": "ของตกแต่งพิเศษ",
    "price": 16,
    "description": "โคมไฟรูปดาวสว่างสดใส",
    "image": "/assets/shop/items/star-lamp.png"
  },
  {
    "id": "crystal-rainbow",
    "name": "คริสตัลสีรุ้ง",
    "category": "ของตกแต่งพิเศษ",
    "price": 17,
    "description": "คริสตัลเปล่งประกายเหมาะกับห้องแฟนตาซี",
    "image": "/assets/shop/items/crystal-rainbow.png"
  },
  {
    "id": "art-brush-kit",
    "name": "ชุดพู่กันศิลป์",
    "category": "ของรางวัล",
    "price": 10,
    "description": "ชุดพู่กันและจานสีวางประดับ",
    "image": "/assets/shop/items/art-brush-kit.png"
  },
  {
    "id": "painting-meadow",
    "name": "ภาพทุ่งหญ้า",
    "category": "ของแขวนผนัง",
    "price": 16,
    "description": "ภาพวิวธรรมชาติกรอบไม้",
    "image": "/assets/shop/items/painting-meadow.png"
  },
  {
    "id": "painting-galaxy",
    "name": "ภาพทางช้างเผือก",
    "category": "ของแขวนผนัง",
    "price": 16,
    "description": "ภาพท้องฟ้ายามคืนเพิ่มบรรยากาศ",
    "image": "/assets/shop/items/painting-galaxy.png"
  },
  {
    "id": "shelf-books",
    "name": "ชั้นหนังสือแขวน",
    "category": "ของแขวนผนัง",
    "price": 12,
    "description": "ชั้นวางหนังสือและกระถางเล็ก",
    "image": "/assets/shop/items/shelf-books.png"
  },
  {
    "id": "pinboard-notes",
    "name": "กระดานบอร์ด",
    "category": "ของแขวนผนัง",
    "price": 12,
    "description": "กระดานติดโน้ตสำหรับมุมแรงบันดาลใจ",
    "image": "/assets/shop/items/pinboard-notes.png"
  },
  {
    "id": "banner-botany",
    "name": "ผ้าธงลายพฤกษา",
    "category": "ของแขวนผนัง",
    "price": 10,
    "description": "ผ้าธงลายใบไม้โทนอบอุ่น",
    "image": "/assets/shop/items/banner-botany.png"
  },
  {
    "id": "wall-clock",
    "name": "นาฬิกาแขวน",
    "category": "ของแขวนผนัง",
    "price": 11,
    "description": "นาฬิกาคลาสสิกเข้ากับห้องศิลป์",
    "image": "/assets/shop/items/wall-clock.png"
  },
  {
    "id": "banner-art-room",
    "name": "ธงห้องศิลป์",
    "category": "ของแขวนผนัง",
    "price": 14,
    "description": "ธงตกแต่งสีน้ำเงินทองสำหรับห้องศิลป์",
    "image": "/assets/shop/items/banner-art-room.png"
  },
  {
    "id": "drawer-chest",
    "name": "ตู้ลิ้นชักไม้",
    "category": "เฟอร์นิเจอร์",
    "price": 18,
    "description": "ตู้ลิ้นชักไม้สำหรับเก็บอุปกรณ์ในห้องศิลป์",
    "image": "/assets/shop/items/drawer-chest.png"
  },
  {
    "id": "bench-green",
    "name": "ม้านั่งเบาะเขียว",
    "category": "เฟอร์นิเจอร์",
    "price": 16,
    "description": "ม้านั่งเบาะนุ่มเพิ่มมุมนั่งพัก",
    "image": "/assets/shop/items/bench-green.png"
  },
  {
    "id": "coat-rack",
    "name": "ราวแขวนไม้",
    "category": "เฟอร์นิเจอร์",
    "price": 12,
    "description": "ราวแขวนไม้สไตล์คลาสสิก",
    "image": "/assets/shop/items/coat-rack.png"
  },
  {
    "id": "gramophone",
    "name": "เครื่องเล่นแผ่นเสียง",
    "category": "ของตกแต่งพิเศษ",
    "price": 22,
    "description": "ของตกแต่งวินเทจให้ห้องดูมีเสน่ห์",
    "image": "/assets/shop/items/gramophone.png"
  },
  {
    "id": "round-mirror",
    "name": "กระจกกลมไม้",
    "category": "ของแขวนผนัง",
    "price": 13,
    "description": "กระจกแขวนผนังกรอบไม้โทนอุ่น",
    "image": "/assets/shop/items/round-mirror.png"
  }
];

export const shopRules = {
  starterPoints: 120,
  note: "เวอร์ชันนี้เริ่มต้นหน้าร้านครูทิว พร้อมของตกแต่ง Pixel Art 39 ชิ้น และระบบแต้มแบบ Demo ในเครื่อง",
};


export const artMissionList = [
  {
    id: "visit-gallery",
    title: "เดินชมแกลเลอรี่",
    type: "สำรวจ",
    emoji: "🏛️",
    reward: 8,
    badgeId: "gallery-walker",
    description: "เข้าชมห้องแกลเลอรี่และเลือกผลงานที่ชอบอย่างน้อย 1 ชิ้น",
    steps: ["เข้าชมแกลเลอรี่", "ดูผลงาน", "จดจำจุดเด่น"]
  },
  {
    id: "open-big-art",
    title: "เปิดดูภาพใหญ่",
    type: "สำรวจ",
    emoji: "🔍",
    reward: 8,
    badgeId: "art-zoom",
    description: "ฝึกสังเกตรายละเอียดของผลงานผ่านหน้าต่างดูภาพใหญ่",
    steps: ["เลือกผลงาน", "กดดูภาพใหญ่", "สังเกตรายละเอียด"]
  },
  {
    id: "visit-three-artworks",
    title: "ชมผลงานเพื่อน 3 ชิ้น",
    type: "สำรวจ",
    emoji: "🖼️",
    reward: 12,
    badgeId: "art-viewer",
    description: "เปิดดูผลงานของเพื่อนหลายชิ้น เพื่อเก็บแรงบันดาลใจ",
    steps: ["เปิดห้องเรียน", "ดู 3 ผลงาน", "จำจุดเด่น"]
  },
  {
    id: "give-star",
    title: "มอบดาวให้เพื่อน",
    type: "ชื่นชม",
    emoji: "⭐",
    reward: 10,
    badgeId: "kind-star",
    description: "ฝึกการชื่นชมผลงานของเพื่อนด้วยการให้ดาว",
    steps: ["เลือกผลงาน", "กดให้ดาว", "ชื่นชมเพื่อน"]
  },
  {
    id: "vote-artwork",
    title: "โหวตผลงานที่ชอบ",
    type: "ชื่นชม",
    emoji: "🗳️",
    reward: 10,
    badgeId: "fair-voter",
    description: "เลือกโหวตผลงานที่ตนเองชอบอย่างมีเหตุผล",
    steps: ["ดูผลงาน", "เลือกชิ้นที่ชอบ", "กดโหวต"]
  },
  {
    id: "give-gift",
    title: "ส่งของขวัญกำลังใจ",
    type: "ชื่นชม",
    emoji: "🎁",
    reward: 12,
    badgeId: "gift-giver",
    description: "ส่งของขวัญให้ศิลปินนักเรียน เพื่อสร้างบรรยากาศเชิงบวก",
    steps: ["เลือกผลงาน", "กดของขวัญ", "ให้กำลังใจ"]
  },
  {
    id: "upload-artwork",
    title: "ส่งผลงานแรกของฉัน",
    type: "สร้างสรรค์",
    emoji: "⬆️",
    reward: 18,
    badgeId: "first-upload",
    description: "อัปโหลดผลงานของตนเองเข้าสู่ห้องแกลเลอรี่",
    steps: ["เตรียมรูป", "ตั้งชื่อผลงาน", "อัปโหลด"]
  },
  {
    id: "write-art-description",
    title: "เขียนแนวคิดผลงาน",
    type: "สร้างสรรค์",
    emoji: "✍️",
    reward: 12,
    badgeId: "story-artist",
    description: "ฝึกอธิบายแนวคิดหรือแรงบันดาลใจของผลงานแบบสั้น ๆ",
    steps: ["ตั้งชื่อ", "เขียนคำอธิบาย", "ตรวจความเรียบร้อย"]
  },
  {
    id: "upload-real-image",
    title: "อัปโหลดภาพจริง",
    type: "สร้างสรรค์",
    emoji: "📷",
    reward: 14,
    badgeId: "real-art-uploader",
    description: "ใช้รูปภาพผลงานจริงแทนสัญลักษณ์ เพื่อให้แกลเลอรี่สมบูรณ์ขึ้น",
    steps: ["ถ่ายรูปงาน", "เลือกไฟล์", "ตรวจ Preview"]
  },
  {
    id: "artist-room",
    title: "เยี่ยมห้องศิลปิน",
    type: "แรงบันดาลใจ",
    emoji: "🧑‍🎨",
    reward: 10,
    badgeId: "artist-visitor",
    description: "เข้าชมห้องศิลปินส่วนตัวของเพื่อน เพื่อดูแนวทางการจัดแสดงผลงาน",
    steps: ["เปิดรายชื่อ", "เข้าห้องศิลปิน", "สังเกตการจัดห้อง"]
  },
  {
    id: "visit-own-room",
    title: "เปิดห้องศิลปินของฉัน",
    type: "แรงบันดาลใจ",
    emoji: "🏠",
    reward: 10,
    badgeId: "my-room-opener",
    description: "เข้าดูห้องของตนเองและตรวจว่าผลงานแสดงถูกต้อง",
    steps: ["เปิดห้องของตนเอง", "ดูโปรไฟล์", "ดูผลงาน"]
  },
  {
    id: "change-avatar",
    title: "เปลี่ยน Avatar",
    type: "แรงบันดาลใจ",
    emoji: "👤",
    reward: 8,
    badgeId: "avatar-stylist",
    description: "เลือก Avatar ให้เหมาะกับตัวตนศิลปินของนักเรียน",
    steps: ["เข้าห้องตนเอง", "เลือก Avatar", "บันทึก"]
  },
  {
    id: "shop-exchange",
    title: "แลกไอเทมตกแต่งห้อง",
    type: "สะสมแต้ม",
    emoji: "🛒",
    reward: 14,
    badgeId: "shop-beginner",
    description: "ใช้แต้มแลกไอเทมจากร้านค้าครูทิว",
    steps: ["เข้าร้านค้า", "เลือกไอเทม", "แลกด้วยแต้ม"]
  },
  {
    id: "decorate-room",
    title: "ตกแต่งห้องศิลปิน",
    type: "สะสมแต้ม",
    emoji: "🛋️",
    reward: 16,
    badgeId: "room-decorator-plus",
    description: "นำไอเทมที่มีไปจัดวางในห้องศิลปินส่วนตัว",
    steps: ["เปิดแก้ไขห้อง", "เลือกไอเทม", "จัดวาง"]
  },
  {
    id: "feature-art-on-wall",
    title: "นำผลงานขึ้นผนัง",
    type: "สะสมแต้ม",
    emoji: "🖼️",
    reward: 16,
    badgeId: "wall-curator",
    description: "เลือกผลงานเด่นของตนเองขึ้นผนังห้องศิลปิน",
    steps: ["เลือกผลงาน", "ขึ้นผนัง", "ดูผลในห้อง"]
  }
];

export const badgeCatalog = [
  { id: "gallery-walker", name: "นักเดินชมแกลเลอรี่", emoji: "🏛️", rarity: "เริ่มต้น" },
  { id: "art-zoom", name: "นักสังเกตรายละเอียด", emoji: "🔍", rarity: "สำรวจ" },
  { id: "art-viewer", name: "นักชมผลงาน", emoji: "🖼️", rarity: "สำรวจ" },
  { id: "kind-star", name: "ดาวแห่งกำลังใจ", emoji: "⭐", rarity: "ชื่นชม" },
  { id: "fair-voter", name: "นักโหวตสร้างสรรค์", emoji: "🗳️", rarity: "ชื่นชม" },
  { id: "gift-giver", name: "ผู้ส่งกำลังใจ", emoji: "🎁", rarity: "ชื่นชม" },
  { id: "first-upload", name: "ผลงานแรก", emoji: "⬆️", rarity: "สร้างสรรค์" },
  { id: "story-artist", name: "ศิลปินนักเล่าเรื่อง", emoji: "✍️", rarity: "สร้างสรรค์" },
  { id: "real-art-uploader", name: "ผู้ส่งภาพจริง", emoji: "📷", rarity: "สร้างสรรค์" },
  { id: "artist-visitor", name: "ผู้เยี่ยมห้องศิลปิน", emoji: "🧑‍🎨", rarity: "แรงบันดาลใจ" },
  { id: "my-room-opener", name: "เจ้าของห้องศิลป์", emoji: "🏠", rarity: "แรงบันดาลใจ" },
  { id: "avatar-stylist", name: "นักออกแบบตัวตน", emoji: "👤", rarity: "แรงบันดาลใจ" },
  { id: "shop-beginner", name: "นักสะสมไอเทม", emoji: "🛒", rarity: "สะสมแต้ม" },
  { id: "room-decorator-plus", name: "นักแต่งห้อง", emoji: "🛋️", rarity: "สะสมแต้ม" },
  { id: "wall-curator", name: "ภัณฑารักษ์ผนัง", emoji: "🖼️", rarity: "สะสมแต้ม" }
];

export const missionRules = {
  note: "ภารกิจในเวอร์ชันนี้เป็น Demo จำนวน 15 ภารกิจ ยังไม่ผูกกับ Portfolio และครูกดจำลองว่าสำเร็จได้ก่อน ยังไม่ตรวจอัตโนมัติจาก Backend",
};


export function getAllRooms() {
  return grades.flatMap((grade) => getRooms(grade.id));
}

export function getAllDemoArtworks() {
  return getAllRooms().flatMap((room, roomIndex) =>
    getArtworksByClassroom(room.id).map((artwork, artworkIndex) => ({
      ...artwork,
      demoOrder: roomIndex * 20 + artworkIndex,
      createdAt: `2026-06-${String(19 - ((roomIndex + artworkIndex) % 14)).padStart(2, "0")}T${String(8 + (artworkIndex % 10)).padStart(2, "0")}:00:00`,
    }))
  );
}

export function getGradeIdFromClassroom(classroomId) {
  return String(classroomId ?? "").split("-")[0] || "m5";
}
