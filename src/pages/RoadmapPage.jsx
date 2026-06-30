import React from "react";

const completed = [
  { version: "v2.0.58", title: "Grade Page UI Refresh", detail: "ปรับหน้าเลือกชั้น/เลือกห้องเป็นประตูแกลเลอรี่ พร้อมห้องเด่นและตัวอย่างผลงาน" },
  { version: "v2.0.59", title: "Classroom Gallery Polish", detail: "ปรับหน้าห้องเรียนรวมเป็น Gallery Wall พร้อมตัวกรองผลงานและ Sidebar นักเรียน" },
  { version: "v2.0.60", title: "Artist Room Final Polish", detail: "ปรับห้องศิลปินให้จบสวย มี Quick Actions โปรไฟล์ ผลงานเด่น และห้องส่วนตัว" },
  { version: "v2.0.61", title: "Upload Flow Final", detail: "ปรับหน้าอัปโหลดให้มีการย่อรูป Checklist Preview และ Error Message ที่ชัดขึ้น" },
  { version: "v2.0.62", title: "Teacher Workflow Polish", detail: "เพิ่มแผงงานที่ครูต้องดูวันนี้ ตรวจผลงาน local และจัดการนักเรียนง่ายขึ้น" },
  { version: "v2.0.63", title: "Settings / Backup / Manual Polish", detail: "ปรับ Backup, Import, คู่มือ และ Roadmap ให้ตรงกับสถานะล่าสุด" },
  { version: "v2.0.64", title: "Demo Stable Check", detail: "เพิ่มเช็คลิสต์ทดสอบ Flow หลักและจุดเตรียมตรวจก่อนเข้าสู่ Online Test Prep" },
  { version: "v2.0.65", title: "Art Missions Hero UI", detail: "นำภาพหัวหน้าเมนูภารกิจศิลป์มาใส่จริง และปรับ UI ให้ใกล้แนวหน้าร้านครูทิวมากขึ้น" },
  { version: "v2.0.66", title: "Missions 15 + Compact UI", detail: "ตัดภารกิจ Portfolio ออก เพิ่มเป็น 15 ภารกิจ และปรับรายการภารกิจให้กระชับเพื่อลดการเลื่อนเมาส์" },
  { version: "v2.0.67", title: "Artist Room Compact Fix", detail: "ปรับกล่อง Profile / Avatar / Badges / Gifts ให้กระชับ แก้ตัวหนังสือ Portfolio และลบพื้นขาวหลังภาพอัปโหลดบนผนัง" },
  { version: "v2.0.68", title: "Artist Wall Upload Fix", detail: "แก้ระบบผนังห้องให้ใช้รูปอัปโหลดแทนงาน Demo เมื่อมีงาน local และแยก render รูปอัปโหลดออกจากกรอบ placeholder เดิม" },
  { version: "v2.0.69", title: "Avatar Popup + Wall Fit", detail: "แก้รูปบนผนังไม่ให้ครอปโดยใช้ contain และเปลี่ยนกล่อง Avatar เป็นป๊อบอัพเลือกภาพขนาดใหญ่" },
  { version: "v2.0.70", title: "Wall Image Size + No Shadow", detail: "ขยายพื้นที่รูปบนผนังให้ใหญ่ขึ้นและตัดเงา/พื้นโปร่งด้านหลังรูปอัปโหลดออก" },
  { version: "v2.0.71", title: "UI Contrast / Readability Pass", detail: "ขยายรูปบนผนังเพิ่มเล็กน้อย และปรับสีตัวหนังสือ/ป้าย/กล่องข้อความให้อ่านชัดขึ้นในหน้าหลัก" },
  { version: "v2.0.72", title: "Specific Text Contrast Fix", detail: "แก้จุดตัวหนังสืออ่านยากเฉพาะหน้าเมนูแกลเลอรี่ ภารกิจศิลป์ แก้ไขห้อง และร้านครูทิว" },
  { version: "v2.0.73", title: "Hard Contrast Fix", detail: "แก้ซ้ำด้วย selector ที่ตรงกับ UI ปัจจุบันของหน้า Gallery Menu และ Room Edit เพื่อให้ตัวหนังสืออ่านได้จริง" },
  { version: "v2.0.74", title: "Gallery Tone Contrast", detail: "ปรับกล่อง Latest Artworks และ Popular Rooms ให้กลับเข้ากับภาพพื้นหลัง แต่ยังอ่านตัวหนังสือได้ชัด" },
  { version: "v2.0.75", title: "Modal Readability Fix", detail: "แก้ตัวหนังสือในหน้าคลิกดูรูปใหญ่ให้ชัด โดยเฉพาะ badge ข้อมูลศิลปิน คะแนน โหวต ดาว และปุ่มต่าง ๆ" },
  { version: "v2.0.76", title: "Gallery Modal + Toggle Fix", detail: "แก้ซ้ำด้วย class ใหม่เฉพาะจุดสำหรับหน้าคลิกดูรูปใหญ่ และปุ่ม ล่าสุด/ยอดนิยม ในหน้าแกลเลอรี่" },
  { version: "v2.0.77", title: "Gallery Menu Final UI Pass", detail: "เก็บ UI หน้า WJD Digital Art Gallery โดยคุมโทน Latest Artworks, Popular Rooms, ปุ่ม ล่าสุด/ยอดนิยม และข้อความในการ์ดให้จบเป็นหน้าเดียว" },
  { version: "v2.0.78", title: "Modal Button Visibility Fix", detail: "แก้ปุ่มกากบาทและปุ่มไปที่ห้องศิลปินในหน้าคลิกดูรูปใหญ่ให้มองเห็นชัด ไม่กลืนพื้นหลัง" },
  { version: "v2.0.79", title: "Artwork Popup / Modal Final UI Pass", detail: "เก็บ UI หน้าคลิกดูรูปใหญ่ทั้งหน้า ได้แก่ ภาพ Caption ข้อมูลศิลปิน คะแนน โหวต ดาว ของขวัญ และปุ่มต่าง ๆ" },
  { version: "v2.0.80", title: "Artist Room Final UI Pass", detail: "เก็บ UI ห้องศิลปิน รูปบนผนัง Artist Profile Avatar Badges Gifts Portfolio และ layout บน PC" },
  { version: "v2.0.81", title: "Room Editor Final UI Pass — Rejected", detail: "เวอร์ชันนี้ไม่เวิร์คและไม่ใช้ต่อ จึงย้อนไปฐาน v2.0.80" },
  { version: "v2.0.82", title: "Rollback to v2.0.80 Stable", detail: "ย้อนกลับไปใช้ฐาน v2.0.80 ที่เสถียรกว่า โดยยังคง Roadmap ต่อไป แต่ยังไม่แตะหน้า Room Editor เพิ่ม" },
  { version: "v2.0.83", title: "Room Preview Blur + Size Hotfix", detail: "แก้เฉพาะจุดหน้าแก้ไขห้อง: เอาวงกลมเบลอกลาง LIVE ROOM PREVIEW ออก และขยายกล่อง Preview ให้ใหญ่ขึ้น" },
  { version: "v2.0.84", title: "Room Decor Limit 8", detail: "ปรับจำนวนของตกแต่งห้องสูงสุดจาก 6 ชิ้นเป็น 8 ชิ้น พร้อมอัปเดตข้อความในหน้าแก้ไขห้อง" },
  { version: "v2.0.85", title: "Upload Page Contrast Hotfix — Rejected", detail: "เวอร์ชันนี้ทำให้หน้าอัปโหลดเพี้ยน จึงไม่ใช้ต่อ" },
  { version: "v2.0.86", title: "Upload Safe Contrast Hotfix", detail: "ย้อนฐานกลับ v2.0.84 แล้วแก้เฉพาะตัวหนังสือหัวข้อ เลือกห้อง/ศิลปิน และ รูปภาพ/ตัวอย่าง แบบไม่แตะพื้นหลัง/กล่องรวม" },
  { version: "v2.0.87", title: "Upload Step Label Visibility Fix — Incomplete", detail: "ยังไม่แก้ครบ เพราะ class scope ไม่ตรงกับ root จริงของหน้า Upload" },
  { version: "v2.0.88", title: "Upload Step Real Fix", detail: "แก้ root class จริงของหน้า Upload และบังคับสีข้อความขั้นตอน 1/3 ใน UPLOAD FINAL FLOW ด้วย class เฉพาะ" },
  { version: "v2.0.89", title: "Upload Step Inline Color Fix", detail: "แก้สีข้อความขั้นตอนใน UPLOAD FINAL FLOW แบบ inline style ใน JSX เพื่อไม่ให้ CSS เก่าทับอีก" },
  { version: "v2.0.90", title: "Portfolio Cover Final Layout", detail: "ปรับหน้า Portfolio PDF หน้า 1: ตัดรูปจานสี/ชื่อศิลปิน/จำนวนผลงาน เหลือชื่อ-สกุลและระดับชั้น จัดคำรับรองครูแบบทางการ และใส่ลายเซ็นครูจริง" },
  { version: "v2.0.91", title: "Portfolio A4 Layout Fix", detail: "ล็อกขนาดหน้า Portfolio ให้เป็น A4 จริงด้วย box-sizing ปรับโครงหน้าปกใหม่ ลดของตกแต่ง ปรับกล่องข้อมูลนักเรียน และจัดข้อความรับรองให้อ่านง่ายขึ้น" },
];

const nextSteps = [
  { version: "v2.0.81", title: "Room Editor Final UI Pass", detail: "เก็บ UI หน้าแก้ไขห้อง เลือกธีมห้อง เลือกผลงานขึ้นผนัง คลังของตกแต่ง และปุ่มจัดตำแหน่ง" },
  { version: "v2.0.67", title: "UI Contrast / Readability Pass", detail: "ไล่แก้จุดที่ตัวหนังสือกลืนพื้นหลังและปรับความชัดของป้าย/การ์ดในแต่ละหน้า" },

  { version: "v2.1.0", title: "Online Test Prep", detail: "เตรียม GitHub/Vercel, ตรวจไฟล์สำหรับ Deploy และแยกจุดที่จะต่อ Backend" },
  { version: "v2.1.1", title: "Demo Login Screen", detail: "ทำหน้า Login จำลอง นักเรียน/ครู พร้อม Asset แยกจากภาพ Mockup" },
  { version: "v2.2.0", title: "Backend / Database Planning", detail: "วางแผน Supabase Auth, Database, Storage และสิทธิ์ครู/นักเรียน" },
];

const demoSystems = [
  "หน้าแรกแบบ Art Gallery First",
  "เมนูแกลเลอรี่ ม.3–ม.6",
  "หน้า Grade Page แบบประตูแกลเลอรี่",
  "หน้า Classroom Gallery Wall",
  "หน้า Artist Room / ห้องศิลปินส่วนตัว",
  "อัปโหลดผลงาน Demo พร้อมย่อรูป",
  "Modal ดูรูปใหญ่ / โหวต / ให้ดาว / ของขวัญ",
  "Avatar สำเร็จรูปและอัปโหลด Avatar เอง",
  "ร้านค้าครูทิว",
  "ภารกิจศิลป์",
  "ตกแต่งห้องและผลงานบนผนัง",
  "Portfolio PDF",
  "Teacher Workflow Dashboard",
  "Backup / Restore",
  "คู่มือใช้งาน",
  "เช็คลิสต์ทดสอบ Demo Stable Check",
];

export default function RoadmapPage({ onNavigate }) {
  return (
    <main className="page roadmap-page-v2019 roadmap-page-v2063">
      <section className="roadmap-hero-v2019 roadmap-hero-v2063">
        <div className="breadcrumb-v202">
          <button onClick={() => onNavigate?.({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <strong>Roadmap</strong>
        </div>
        <span className="kicker">ROADMAP</span>
        <h1>WJD Digital Gallery Roadmap</h1>
        <p>
สถานะล่าสุด: v2.0.91 ล็อกหน้า Portfolio ให้เป็น A4 จริง ปรับหน้าปกใหม่ให้สมดุลขึ้น และจัดกล่องข้อมูล/คำรับรองให้อ่านง่ายขึ้น
        </p>
      </section>

      <section className="roadmap-summary-v2019 roadmap-summary-v2063">
        <article><span>✅</span><strong>{completed.length}</strong><small>เวอร์ชันล่าสุดที่ทำแล้ว</small></article>
        <article><span>📄</span><strong>v2.0.90</strong><small>Portfolio Cover</small></article>
        <article><span>📐</span><strong>v2.0.91</strong><small>A4 Layout Fix</small></article>
        <article><span>✅</span><strong>v2.0.92</strong><small>Quick QA</small></article>
        <article><span>☁️</span><strong>v2.1.0</strong><small>Online Test Prep</small></article>
      </section>

      <section className="roadmap-columns-v2019 roadmap-columns-v2063">
        <article className="panel">
          <span className="kicker">COMPLETED</span>
          <h2>ทำเสร็จแล้วล่าสุด</h2>
          <div className="timeline-list-v2019">
            {completed.map((item) => (
              <section key={item.version}>
                <b>{item.version}</b>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </section>
            ))}
          </div>
        </article>

        <article className="panel">
          <span className="kicker">NEXT</span>
          <h2>แผนถัดไป</h2>
          <div className="timeline-list-v2019 next-v2019">
            {nextSteps.map((item) => (
              <section key={item.version}>
                <b>{item.version}</b>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </section>
            ))}
          </div>
        </article>
      </section>

      <section className="panel system-ready-v2019 system-ready-v2063">
        <div className="panel-title-row-v201">
          <div>
            <span className="kicker">SYSTEMS IN DEMO</span>
            <h2>ระบบที่มีใน Demo ตอนนี้</h2>
          </div>
          <button className="mini-btn-v201" onClick={() => onNavigate?.({ page: "manual" })}>เปิดคู่มือใช้งาน</button>
        </div>
        <div>
          {demoSystems.map((item) => (
            <article key={item}>✅ {item}</article>
          ))}
        </div>
      </section>

      <section className="panel roadmap-online-note-v2063">
        <span className="kicker">ONLINE LATER</span>
        <h2>หน้า Login จะกลับมาทำช่วงออนไลน์</h2>
        <p>
          ตอนนี้ยังไม่ทำ Login จริง รอช่วง v2.1.x ก่อน แล้วค่อยแยก Asset หน้า Login เช่น background ห้องแกลเลอรี่,
          mascot, logo WJD และไอคอนเมนูต่าง ๆ ตาม Mockup ที่ออกแบบไว้
        </p>
      </section>
    </main>
  );
}
