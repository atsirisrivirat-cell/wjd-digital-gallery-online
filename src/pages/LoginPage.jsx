import React, { useMemo, useState } from "react";

const loginRoles = [
  {
    id: "student",
    icon: "🧑‍🎨",
    title: "นักเรียน",
    subtitle: "ดูผลงาน อัปโหลด Demo แต่งห้อง และสร้าง Portfolio",
    name: "นักเรียนตัวอย่าง",
    studentId: "s1",
  },
  {
    id: "teacher",
    icon: "👨‍🏫",
    title: "ครู",
    subtitle: "ดู Dashboard จัดการนักเรียน ผลงาน แต้ม และ Backup",
    name: "ครูทิว",
    studentId: "teacher",
  },
  {
    id: "viewer",
    icon: "👁️",
    title: "ผู้ชม",
    subtitle: "ดูแกลเลอรี่และห้องศิลปินเท่านั้น เหมาะกับงานจัดแสดง",
    name: "ผู้ชมแกลเลอรี่",
    studentId: "viewer",
  },
];

export default function LoginPage({ onLogin, onNavigate }) {
  const [selectedRole, setSelectedRole] = useState("student");
  const selected = useMemo(() => loginRoles.find((role) => role.id === selectedRole) ?? loginRoles[0], [selectedRole]);

  function submitLogin(event) {
    event.preventDefault();
    onLogin?.({
      role: selected.id,
      studentId: selected.studentId,
      name: selected.name,
    });
  }

  return (
    <main className="page login-page-v211">
      <section className="login-hero-v211">
        <div className="login-badge-v211">WJD DIGITAL GALLERY · LOGIN DEMO</div>
        <h1>เข้าสู่ระบบแกลเลอรี่</h1>
        <p>
          เวอร์ชันนี้เป็นหน้า Login แบบ Demo เพื่อเตรียมฐานก่อนเชื่อม Supabase Auth จริง
          ใน Phase Online
        </p>
      </section>

      <form className="login-panel-v211" onSubmit={submitLogin}>
        <div className="login-role-grid-v211">
          {loginRoles.map((role) => (
            <button
              key={role.id}
              type="button"
              className={`login-role-card-v211 ${selectedRole === role.id ? "active" : ""}`}
              onClick={() => setSelectedRole(role.id)}
            >
              <span className="login-role-icon-v211">{role.icon}</span>
              <strong>{role.title}</strong>
              <small>{role.subtitle}</small>
            </button>
          ))}
        </div>

        <div className="login-summary-v211">
          <span>{selected.icon}</span>
          <div>
            <strong>กำลังเข้าสู่ระบบในบทบาท: {selected.title}</strong>
            <small>ชื่อ Demo: {selected.name}</small>
          </div>
        </div>

        <div className="login-actions-v211">
          <button type="submit" className="primary-action-v211">เข้าสู่ระบบ Demo</button>
          <button type="button" className="secondary-action-v211" onClick={() => onNavigate?.({ page: "home" })}>
            เข้าหน้าแรกโดยไม่เลือกบทบาท
          </button>
        </div>

        <p className="login-note-v211">
          หมายเหตุ: ยังไม่ใช้รหัสผ่านจริง ยังไม่เชื่อม Supabase Auth และยังไม่เก็บข้อมูลผู้ใช้บน Cloud
        </p>
      </form>
    </main>
  );
}
