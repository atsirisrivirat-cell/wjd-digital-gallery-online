import React, { useMemo, useState } from "react";
import SupabaseStatusPanel from "../components/SupabaseStatusPanel.jsx";

function getSizeLabel(data) {
  const text = JSON.stringify(data);
  const bytes = new Blob([text]).size;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export default function SettingsPage({
  onNavigate,
  currentUser,
  soundOn,
  onToggleSound,
  onToggleRole,
  localArtworks,
  engagements,
  shopState,
  missionState,
  teacherControlState,
  roomStyleState,
  avatarState = {},
  onImportDemoData,
  onResetDemo,
}) {
  const [message, setMessage] = useState("");
  const [backupCopied, setBackupCopied] = useState(false);

  const backupData = useMemo(() => ({
    app: "WJD Digital Gallery",
    version: "2.0.92-portfolio-cover-final-layout",
    exportedAt: new Date().toISOString(),
    localArtworks,
    engagements,
    shopState,
    missionState,
    teacherControlState,
    roomStyleState,
    avatarState,
  }), [localArtworks, engagements, shopState, missionState, teacherControlState, roomStyleState, avatarState]);

  const storageCards = [
    { id: "artworks", emoji: "🖼️", label: "ผลงานที่อัปโหลดในเครื่อง", value: localArtworks.length },
    { id: "engagements", emoji: "⭐", label: "ข้อมูลดาว/โหวต/ของขวัญ", value: Object.keys(engagements).length },
    { id: "shop", emoji: "🛒", label: "ไอเทมที่แลกแล้ว", value: shopState.purchased.length },
    { id: "missions", emoji: "🎯", label: "ภารกิจสำเร็จ", value: missionState.completed.length },
    { id: "users", emoji: "🧑‍🎨", label: "ยูสเซอร์นักเรียน", value: teacherControlState?.studentUsers?.length ?? 0 },
    { id: "rooms", emoji: "🏠", label: "ห้องที่ตกแต่งแล้ว", value: Object.keys(roomStyleState ?? {}).length },
    { id: "avatars", emoji: "👤", label: "Avatar ที่เลือกแล้ว", value: Object.keys(avatarState ?? {}).length },
  ];

  function copyBackupSummary() {
    const summary = [
      "WJD Digital Gallery Backup Summary",
      `Export time: ${backupData.exportedAt}`,
      `ผลงาน local: ${localArtworks.length}`,
      `Engagements: ${Object.keys(engagements).length}`,
      `ยูสเซอร์นักเรียน: ${teacherControlState?.studentUsers?.length ?? 0}`,
      `ห้องที่ตกแต่งแล้ว: ${Object.keys(roomStyleState ?? {}).length}`,
      `Avatar ที่เลือกแล้ว: ${Object.keys(avatarState ?? {}).length}`,
      `ขนาดข้อมูลประมาณ: ${getSizeLabel(backupData)}`,
    ].join("\n");
    navigator.clipboard?.writeText(summary);
    setBackupCopied(true);
    setMessage("คัดลอกสรุปข้อมูล Backup แล้ว");
    window.setTimeout(() => setBackupCopied(false), 1800);
  }

  function downloadBackup() {
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `wjd-gallery-demo-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setMessage("ส่งออกไฟล์สำรองข้อมูล Demo แล้ว");
  }

  function handleImport(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        onImportDemoData({
          localArtworks: Array.isArray(imported.localArtworks) ? imported.localArtworks : [],
          engagements: imported.engagements ?? {},
          shopState: imported.shopState ?? { purchased: [], spentPoints: 0, history: [] },
          missionState: imported.missionState ?? { completed: [], points: 0, history: [] },
          teacherControlState: imported.teacherControlState,
          roomStyleState: imported.roomStyleState,
          avatarState: imported.avatarState,
        });
        setMessage("นำเข้าข้อมูล Demo สำเร็จ");
      } catch (error) {
        console.warn(error);
        setMessage("นำเข้าไม่สำเร็จ ไฟล์ไม่ใช่ JSON ที่ถูกต้อง");
      }
    };
    reader.readAsText(file);
  }

  function handleReset() {
    const ok = window.confirm("ต้องการล้างข้อมูล Demo ในเครื่องนี้หรือไม่?");
    if (!ok) return;
    onResetDemo();
    setMessage("ล้างข้อมูล Demo ในเครื่องเรียบร้อยแล้ว");
  }

  return (
    <main className="page settings-page-v2011 settings-page-v2063">
      <section className="settings-hero-v2011 settings-hero-v2063">
        <div className="breadcrumb-v202">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <strong>ตั้งค่าระบบ</strong>
        </div>

        <div className="settings-hero-grid-v2011 settings-hero-grid-v2063">
          <div>
            <span className="kicker">SYSTEM SETTINGS</span>
            <h1>ตั้งค่าและสำรองข้อมูล Demo</h1>
            <p>
              หน้านี้ช่วยจัดการข้อมูลที่เก็บในเครื่อง เช่น ผลงานที่อัปโหลด ดาว โหวต ของขวัญ
              ร้านค้าครูทิว ภารกิจศิลป์ และระบบครู
            </p>
          </div>

          <div className="settings-size-card-v2011 settings-size-card-v2063">
            <span>💾</span>
            <strong>{getSizeLabel(backupData)}</strong>
            <small>ขนาดข้อมูล Demo โดยประมาณ</small>
          </div>
        </div>
      </section>

      {message && <section className="settings-message-v2011 settings-message-v2063">{message}</section>}

      <section className="settings-grid-v2011 settings-grid-v2063">
        {storageCards.map((card) => (
          <article key={card.id}>
            <span>{card.emoji}</span>
            <strong>{card.value}</strong>
            <small>{card.label}</small>
          </article>
        ))}
      </section>

      <section className="settings-stable-check-v2064">
        <div>
          <span className="kicker">DEMO STABLE CHECK</span>
          <h2>รอบทดสอบก่อน Online Test Prep</h2>
          <p>หลังรันแอป ให้ไล่ตรวจหน้าแรก แกลเลอรี่ อัปโหลด ห้องศิลปิน ระบบครู และ Backup ตามลำดับ</p>
        </div>
        <button onClick={() => onNavigate({ page: "manual" })}>เปิดเช็คลิสต์ทดสอบ</button>
      </section>

      <section className="settings-safe-note-v2063">
        <article><span>💾</span><strong>ข้อมูลยังอยู่ในเครื่อง</strong><small>ย้ายเครื่องต้อง Export Backup ก่อน</small></article>
        <article><span>🌐</span><strong>ยังไม่ใช่ออนไลน์จริง</strong><small>Login / Database จะทำช่วง v2.1.x</small></article>
        <article><span>✅</span><strong>เหมาะกับ Demo</strong><small>ใช้ทดสอบ Flow ทั้งระบบบน PC ได้</small></article>
      </section>

      <div className="settings-layout-v2011 settings-layout-v2063">
        <section className="panel settings-backup-panel-v2063">
          <span className="kicker">DEMO BACKUP</span>
          <h2>สำรอง / นำเข้าข้อมูล Demo</h2>
          <p className="settings-note-v2011">
            ข้อมูลในเวอร์ชันนี้ยังเก็บในเครื่องด้วย localStorage ไม่ใช่ฐานข้อมูลออนไลน์
            จึงควรมีปุ่มส่งออกสำรองไว้สำหรับทดสอบหรือย้ายเครื่อง
          </p>

          <div className="backup-actions-v2011 backup-actions-v2063">
            <button className="primary" onClick={downloadBackup}>ส่งออกไฟล์ Backup JSON</button>
            <button type="button" onClick={copyBackupSummary}>{backupCopied ? "คัดลอกแล้ว" : "คัดลอกสรุป Backup"}</button>
            <label className="import-label-v2011 import-label-v2063">
              นำเข้าไฟล์ Backup JSON
              <input type="file" accept="application/json,.json" onChange={handleImport} />
            </label>
            <button className="danger-v2011" onClick={handleReset}>ล้างข้อมูล Demo</button>
          </div>

          <div className="backup-flow-v2063">
            <article><b>1</b><span>ส่งออก JSON</span><small>เก็บไว้ก่อนล้างเครื่องหรือย้ายเครื่อง</small></article>
            <article><b>2</b><span>เก็บไฟล์ให้ดี</span><small>ไฟล์นี้คือข้อมูล Demo ทั้งหมดในเครื่อง</small></article>
            <article><b>3</b><span>นำเข้าเมื่อต้องการ</span><small>กลับมาหน้านี้แล้วเลือกไฟล์ JSON</small></article>
          </div>

          <div className="backup-preview-v2011">
            <h3>ข้อมูลที่จะถูกสำรอง</h3>
            <ul>
              <li>ผลงานที่อัปโหลดในเครื่อง</li>
              <li>ข้อมูลให้ดาว / โหวต / ของขวัญ</li>
              <li>ข้อมูลร้านค้าครูทิวและไอเทมที่แลกแล้ว</li>
              <li>ข้อมูลภารกิจศิลป์และเหรียญรางวัล</li>
              <li>ข้อมูลระบบครู ยูสเซอร์นักเรียน การเลื่อนชั้น และราคาสินค้า</li>
              <li>ข้อมูลตกแต่งห้องศิลปินส่วนตัว</li>
              <li>ข้อมูล Avatar ที่นักเรียนเลือก</li>
            </ul>
          </div>
        </section>

        <aside className="settings-side-v2011 settings-side-v2063">
          <section className="panel settings-help-panel-v2019fix settings-help-panel-v2063">
            <span className="kicker">HELP & ROADMAP</span>
            <h2>คู่มือและแผนพัฒนา</h2>
            <p>
              รวมหน้าคู่มือใช้งานและ Roadmap ไว้ในตั้งค่า เพื่อไม่ให้เมนูหลักด้านบนแน่นเกินไป
            </p>
            <div className="settings-help-actions-v2019fix">
              <button onClick={() => onNavigate({ page: "manual" })}>
                <span>📘</span>
                <strong>คู่มือใช้งาน</strong>
                <small>นักเรียน / ครู / สถานะ Demo</small>
              </button>
              <button onClick={() => onNavigate({ page: "roadmap" })}>
                <span>🗺️</span>
                <strong>Roadmap</strong>
                <small>เวอร์ชันที่ทำแล้วและแผนถัดไป</small>
              </button>
            </div>
          </section>

          <section className="panel settings-mode-panel-v2063">
            <span className="kicker">USER MODE</span>
            <h2>โหมดผู้ใช้</h2>
            <div className="mode-card-v2011">
              <span>{currentUser.role === "teacher" ? "👨‍🏫" : "🧑‍🎨"}</span>
              <strong>{currentUser.role === "teacher" ? "โหมดครู" : "โหมดนักเรียน"}</strong>
              <small>{currentUser.name}</small>
              <button onClick={onToggleRole}>สลับโหมด</button>
            </div>
          </section>

          <section className="panel settings-sound-panel-v2063">
            <span className="kicker">SOUND</span>
            <h2>เสียงและการโต้ตอบ</h2>
            <div className="sound-card-v2011">
              <span>{soundOn ? "🔊" : "🔇"}</span>
              <strong>{soundOn ? "เปิดเสียง UI" : "ปิดเสียง UI"}</strong>
              <small>ตอนนี้เป็นระบบตั้งค่าเสียงเบื้องต้น ยังไม่ใส่ไฟล์ mp3 จริง</small>
              <button onClick={onToggleSound}>{soundOn ? "ปิดเสียง" : "เปิดเสียง"}</button>
            </div>
          </section>

          <section className="panel settings-backend-panel-v2063">
            <span className="kicker">BACKEND READY</span>
            <h2>เตรียมต่อระบบจริง</h2>
            <div className="backend-list-v2011">
              <article><span>✅</span><strong>แยกหน้าและระบบแล้ว</strong><small>พร้อมต่อฐานข้อมูลทีละส่วน</small></article>
              <article><span>✅</span><strong>มีข้อมูล Demo ชัดเจน</strong><small>รู้ว่าต้องย้ายอะไรไป Backend</small></article>
              <article><span>⏳</span><strong>ยังไม่ออนไลน์จริง</strong><small>ต้องต่อ Supabase / Cloud Storage ภายหลัง</small></article>
            </div>
          </section>
        </aside>
      </div>
          <SupabaseStatusPanel />
    </main>
  );
}
