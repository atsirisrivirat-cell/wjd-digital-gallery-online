import React, { useState } from "react";

const quickSteps = [
  { id: "open-gallery", icon: "🏛️", title: "เข้าชมแกลเลอรี่", text: "เลือกชั้น ม.3–ม.6 แล้วเลือกห้องเรียนที่ต้องการชมผลงาน", route: { page: "gallery" }, button: "ไปหน้าแกลเลอรี่" },
  { id: "my-room", icon: "🏠", title: "เข้าห้องของตนเอง", text: "ดูผลงานของตัวเอง แต่งห้อง และสร้าง Portfolio", route: { page: "artist", studentId: "s1" }, button: "เปิดห้องตัวอย่าง" },
  { id: "upload", icon: "⬆️", title: "อัปโหลดผลงาน", text: "เพิ่มผลงานใหม่เข้าแกลเลอรี่ Demo ผลงานจะแสดงทันที", route: { page: "upload" }, button: "ไปหน้าอัปโหลด" },
  { id: "portfolio", icon: "📄", title: "สร้าง Portfolio PDF A4", text: "เลือกผลงาน จัดลำดับ แล้วสร้าง/บันทึก Portfolio PDF A4 ได้ทันที", route: { page: "portfolio", studentId: "s1" }, button: "เปิด Portfolio" },
];

const studentGuide = [
  { icon: "🏛️", title: "ดูแกลเลอรี่", text: "กดเมนูแกลเลอรี่ เลือกระดับชั้น แล้วเลือกห้องเพื่อดูผลงานของเพื่อน" },
  { icon: "🖼️", title: "ดูรูปใหญ่", text: "คลิกที่ผลงานเพื่อเปิดภาพขนาดใหญ่ มีปุ่มก่อนหน้า/ถัดไป และข้อมูลผลงาน" },
  { icon: "⭐", title: "ให้ดาว / โหวต / ของขวัญ", text: "ใช้ปุ่มบนการ์ดผลงานหรือในหน้าต่างดูรูป เพื่อแสดงความชื่นชม" },
  { icon: "🛒", title: "ร้านค้าครูทิว", text: "ใช้แต้ม Demo แลกกรอบ พื้นหลัง ป้ายชื่อ หรือของตกแต่งห้อง" },
  { icon: "🎯", title: "ภารกิจศิลป์", text: "ทำภารกิจเพื่อรับแต้มและเหรียญสะสมในห้องศิลปิน" },
  { icon: "🏠", title: "ตกแต่งห้อง", text: "เข้าห้องของตนเอง แล้วกดแก้ไขห้อง เลือกผลงานขึ้นผนังและใช้ไอเทมที่มี" },
  { icon: "📄", title: "Portfolio PDF A4", text: "เลือกผลงาน จัดลำดับ และกดพิมพ์/บันทึกเป็น PDF ได้ทันที" },
];

const teacherGuide = [
  { icon: "👨‍🏫", title: "เข้าสู่ระบบครู", text: "กดเมนูครู หรือสลับโหมดจากปุ่มด้านบนเป็นโหมดครู" },
  { icon: "🧑‍🎨", title: "เพิ่มนักเรียน", text: "ในระบบครู กรอกชื่อนักเรียน ชื่อศิลปิน ระดับชั้น ห้อง Avatar และแต้มเริ่มต้น" },
  { icon: "💎", title: "แจกแต้ม / ลบแต้ม", text: "กำหนดจำนวนแต้ม แล้วกด +แต้ม หรือ -แต้ม ที่รายชื่อนักเรียน" },
  { icon: "🚚", title: "ย้ายห้อง", text: "เลือกนักเรียน เลือกระดับชั้นและห้องปลายทาง แล้วกดย้ายห้องนักเรียน" },
  { icon: "🎓", title: "เลื่อนชั้น", text: "เลือกปีการศึกษา แล้วเลื่อนชั้นทั้งระบบหรือเฉพาะระดับชั้น ม.3–ม.6" },
  { icon: "🛒", title: "ปรับราคาสินค้า", text: "กำหนดราคาสินค้าในร้านค้าครูทิวได้จากหน้าระบบครู" },
  { icon: "🗑️", title: "ลบ/กู้คืนนักเรียน", text: "ลบยูสเซอร์นักเรียนแบบ Demo และสามารถกรองสถานะถูกลบเพื่อกู้คืนได้" },
  { icon: "💾", title: "Backup / Restore", text: "ไปหน้าตั้งค่าเพื่อ Export หรือ Import ข้อมูล Demo ในเครื่อง" },
];

const quickQaNotesV2095 = [
  { icon: "✅", title: "Portfolio", text: "สถานะผ่านแล้ว ใช้ v2.0.94 เป็นฐาน ไม่แก้ต่อในรอบนี้" },
  { icon: "⬆️", title: "Upload", text: "ผ่านการแก้ step label แล้ว แต่ควรเช็กด้วยตาอีกครั้งเมื่อทดสอบจริง" },
  { icon: "🏠", title: "Room Editor", text: "เคย rollback v2.0.81 แล้ว ใช้แนวทางแก้เฉพาะจุดเท่านั้น" },
  { icon: "🧪", title: "Quick QA", text: "รอบนี้ไม่แก้ UI ใหญ่ ตรวจ flow ทั้งระบบและบันทึกจุดที่ควรเฝ้าดู" },
];

const demoStatus = [
  { system: "หน้าแรก / แกลเลอรี่", status: "Demo พร้อมทดสอบ", detail: "เข้าชมชั้น ห้อง ผลงานล่าสุด โหวตสูงสุด และห้องยอดนิยมได้" },
  { system: "อัปโหลดผลงาน", status: "Demo ในเครื่อง", detail: "ใช้ localStorage และ DataURL ยังไม่ใช่ Cloud Storage จริง" },
  { system: "โหวต / ดาว / ของขวัญ", status: "Demo ในเครื่อง", detail: "นับคะแนนใน localStorage ยังไม่มีระบบกันโหวตซ้ำจริง" },
  { system: "ร้านค้าครูทิว", status: "Demo พร้อมทดสอบ", detail: "แลกไอเทมและนำไปตกแต่งห้องได้ในเครื่อง" },
  { system: "ห้องศิลปิน", status: "Demo พร้อมทดสอบ", detail: "แสดงผลงานบนผนัง เลือกรูปแบบห้อง และใช้ไอเทมตกแต่งได้" },
  { system: "Portfolio PDF A4", status: "ใช้งานผ่าน Browser Print", detail: "เลือก 4–6 รูป จัดลำดับ แล้วบันทึกเป็น PDF ได้" },
  { system: "ระบบครู", status: "Demo พร้อมทดสอบ", detail: "เพิ่มนักเรียน แจกแต้ม ย้ายห้อง เลื่อนชั้น และปรับราคาสินค้าได้" },
  { system: "หน้า Grade / Classroom / Artist Room", status: "Polish แล้ว", detail: "ปรับ UI ใหม่ช่วง v2.0.58–v2.0.60 ให้เป็น Gallery Zone ชัดขึ้น" },
  { system: "Upload Flow", status: "Final Flow", detail: "มีการย่อรูป ตรวจความยาวข้อความ Checklist และ Preview ใน v2.0.61" },
  { system: "Teacher Workflow", status: "Polish แล้ว", detail: "มีแผงงานที่ครูต้องดูวันนี้ ค้นหา/กรองผลงาน local และจัดการนักเรียนใน v2.0.62" },
  { system: "Settings / Backup / Manual", status: "Polish แล้ว", detail: "ปรับสรุป Backup คู่มือ และ Roadmap ให้ตรงกับสถานะล่าสุดใน v2.0.63" },
  { system: "Login / Database จริง", status: "ยังไม่ทำ", detail: "จะอยู่ช่วง v2.1.x เมื่อเริ่ม Supabase/Backend" },
];


const stableCheckFlow = [
  { group: "01 หน้าแรก / เมนูหลัก", items: ["เปิดหน้าแรกได้", "ปุ่มเมนูหลักกดได้", "สลับโหมดนักเรียน/ครูได้", "เปิดห้องของตนเองได้"] },
  { group: "02 Gallery Flow", items: ["เข้าเมนูแกลเลอรี่ได้", "เลือก ม.3–ม.6 ได้", "เลือกห้องเรียนได้", "เปิดรูปใหญ่จากผลงานได้"] },
  { group: "03 Upload Flow", items: ["เลือกชั้น/ห้อง/ศิลปินได้", "ใส่ชื่อผลงานและเทคนิคได้", "เลือกรูปไม่เกิน 5 MB ได้", "ระบบย่อรูปและแสดง Preview ได้", "บันทึกแล้วไปห้อง Gallery ได้"] },
  { group: "04 Artist Room", items: ["เปิดห้องศิลปินได้", "ดูผลงานเด่นได้", "เปลี่ยน Avatar ได้", "ไปหน้าแก้ไขห้องได้", "กลับ Portfolio ได้"] },
  { group: "05 Room Decoration", items: ["เลือกไอเทมได้", "ลากย้ายตำแหน่งได้", "ปรับขนาดได้", "ล็อก/ปลดล็อกของตกแต่งได้", "เลือกผลงานขึ้นผนังได้"] },
  { group: "06 Teacher Workflow", items: ["เข้า Dashboard ครูได้", "ค้นหานักเรียนได้", "เพิ่ม/ลบ/กู้คืนนักเรียนได้", "ตรวจผลงาน local ได้", "เปิดห้องจากรายการตรวจได้"] },
  { group: "07 Backup / Restore", items: ["Export Backup JSON ได้", "คัดลอกสรุป Backup ได้", "Import JSON ได้", "ล้างข้อมูล Demo มี confirm ก่อนล้าง"] },
];

const troubleshooting = [
  { problem: "เปิดหน้าแล้วข้อมูลหาย", fix: "ข้อมูล Demo เก็บในเครื่อง/เบราว์เซอร์เดิม หากเปลี่ยนเครื่องหรือเคลียร์ browser data ข้อมูลจะหาย ควร Export Backup ก่อน" },
  { problem: "รูปไม่ขึ้นหลังย้ายเครื่อง", fix: "รูป Demo เป็นข้อมูลใน localStorage ไม่ใช่ไฟล์ออนไลน์จริง ต้องใช้ระบบ Backend/Storage ใน v2.1.x" },
  { problem: "พิมพ์ PDF แล้วหน้าเพี้ยน", fix: "เลือก Save as PDF ตั้งค่ากระดาษ A4 และปิด Header/Footer ของเบราว์เซอร์" },
  { problem: "แต้ม/โหวตดูไม่ตรง", fix: "เวอร์ชันนี้เป็น Demo ในเครื่อง ยังไม่ใช่ฐานข้อมูลจริง ถ้าต้องการเริ่มใหม่ให้ไปหน้าตั้งค่าแล้วล้างข้อมูล Demo" },
];

export default function ManualPage({ onNavigate }) {
  const [tab, setTab] = useState("start");

  return (
    <main className="page manual-page-v2019 manual-page-v2063">
      <section className="manual-hero-v2019 manual-hero-v2063">
        <div className="breadcrumb-v202">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <strong>คู่มือใช้งาน</strong>
        </div>

        <div className="manual-hero-grid-v2019">
          <div>
            <span className="kicker">USER MANUAL v2.1.6</span>
            <h1>คู่มือใช้งาน WJD Digital Gallery</h1>
            <p>
              คู่มือสั้นสำหรับนักเรียนและครู เพื่อให้เริ่มใช้งาน Demo ได้ง่าย
              เข้าใจว่าส่วนใดพร้อมทดสอบ และส่วนใดยังรอต่อ Backend จริง
            </p>
          </div>

          <div className="manual-hero-card-v2019">
            <span>📘</span>
            <strong>Manual Ready</strong>
            <small>Student / Teacher / Demo Status</small>
          </div>
        </div>
      </section>

      <nav className="manual-tabs-v2019 no-print">
        <button className={tab === "start" ? "active" : ""} onClick={() => setTab("start")}>เริ่มต้นใช้งาน</button>
        <button className={tab === "student" ? "active" : ""} onClick={() => setTab("student")}>คู่มือนักเรียน</button>
        <button className={tab === "teacher" ? "active" : ""} onClick={() => setTab("teacher")}>คู่มือครู</button>
        <button className={tab === "status" ? "active" : ""} onClick={() => setTab("status")}>สถานะ Demo</button>
        <button className={tab === "fix" ? "active" : ""} onClick={() => setTab("fix")}>แก้ปัญหาเบื้องต้น</button>
        <button className={tab === "stable" ? "active" : ""} onClick={() => setTab("stable")}>เช็คลิสต์ทดสอบ</button>
      </nav>

      {tab === "start" && (
        <>
          <section className="manual-section-v2019">
            <div className="section-heading-v2019">
              <span className="kicker">QUICK START</span>
              <h2>เริ่มต้นใช้งานใน 4 ขั้นตอน</h2>
              <p>เหมาะสำหรับเปิดให้นักเรียนทดลองใช้งานครั้งแรก</p>
            </div>

            <div className="quick-start-grid-v2019">
              {quickSteps.map((step, index) => (
                <article key={step.id}>
                  <div className="step-number-v2019">{index + 1}</div>
                  <span>{step.icon}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <button onClick={() => onNavigate(step.route)}>{step.button}</button>
                </article>
              ))}
            </div>
          </section>

          <section className="manual-flow-v2019">
            <span className="kicker">STUDENT FLOW</span>
            <h2>ลำดับการใช้งานที่แนะนำ</h2>
            <div>
              {["เลือกชั้น/ห้อง", "ชมผลงาน", "โหวต/ให้ดาว", "เข้าห้องตัวเอง", "อัปโหลดผลงาน", "แต่งห้อง", "ทำภารกิจ", "สร้าง Portfolio"].map((item, index) => (
                <article key={item}>
                  <strong>{index + 1}</strong>
                  <span>{item}</span>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {tab === "student" && (
        <section className="manual-section-v2019">
          <div className="section-heading-v2019">
            <span className="kicker">STUDENT MANUAL</span>
            <h2>คู่มือนักเรียน</h2>
            <p>ใช้เป็นคำอธิบายหน้าห้องเรียนหรือติดไว้ก่อนให้นักเรียนทดลอง</p>
          </div>
          <div className="manual-card-grid-v2019">
            {studentGuide.map((item) => (
              <article key={item.title}>
                <span>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === "teacher" && (
        <section className="manual-section-v2019">
          <div className="section-heading-v2019">
            <span className="kicker">TEACHER MANUAL</span>
            <h2>คู่มือครู</h2>
            <p>ใช้ตรวจการทำงานของระบบครูในช่วง Demo ก่อนขึ้นระบบออนไลน์จริง</p>
          </div>
          <div className="manual-card-grid-v2019 teacher-guide-v2019">
            {teacherGuide.map((item) => (
              <article key={item.title}>
                <span>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === "status" && (
        <section className="manual-section-v2019">
          <div className="section-heading-v2019">
            <span className="kicker">DEMO STATUS</span>
            <h2>สถานะระบบ Demo</h2>
            <p>ใช้บอกผู้ทดลองว่าอะไรใช้งานได้แล้ว และอะไรยังเป็นข้อมูลจำลอง</p>
          </div>
          <div className="demo-status-table-v2019">
            {demoStatus.map((item) => (
              <article key={item.system}>
                <strong>{item.system}</strong>
                <span>{item.status}</span>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === "stable" && (
        <section className="manual-section-v2019 stable-check-section-v2064">
          <div className="section-heading-v2019">
            <span className="kicker">DEMO STABLE CHECK</span>
            <h2>เช็คลิสต์ทดสอบ Demo ก่อนขึ้นออนไลน์</h2>
            <p>ใช้ไล่ตรวจ Flow หลักของระบบบน PC หลังแตกไฟล์และรัน npm run dev</p>
          </div>
          <div className="stable-check-grid-v2064">
            {stableCheckFlow.map((group) => (
              <article key={group.group}>
                <h3>{group.group}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}><span>□</span>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="stable-check-note-v2064">
            <strong>หมายเหตุ</strong>
            <p>ถ้าพบปัญหา ให้จับภาพหน้าจอและบอกชื่อหน้าที่เจอ เช่น Upload, Artist Room, Teacher Dashboard หรือ Backup เพื่อแก้เป็นเวอร์ชันย่อยต่อไป</p>
          </div>
        </section>
      )}

      {tab === "fix" && (
        <section className="manual-section-v2019">
          <div className="section-heading-v2019">
            <span className="kicker">TROUBLESHOOTING</span>
            <h2>แก้ปัญหาเบื้องต้น</h2>
            <p>รวมปัญหาที่มีโอกาสเจอตอนทดสอบ Demo</p>
          </div>
          <div className="troubleshoot-list-v2019">
            {troubleshooting.map((item) => (
              <article key={item.problem}>
                <h3>{item.problem}</h3>
                <p>{item.fix}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
