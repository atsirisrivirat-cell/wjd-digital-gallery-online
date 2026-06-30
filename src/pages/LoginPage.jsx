import React, { useMemo, useState } from "react";

const loginRoles = [
  {
    id: "student",
    icon: "🧑‍🎨",
    title: "นักเรียน",
    subtitle: "อัปโหลดผลงาน จัดห้อง และสร้าง Portfolio",
    name: "นักเรียนตัวอย่าง",
    studentId: "s1",
  },
  {
    id: "teacher",
    icon: "👨‍🏫",
    title: "ครู",
    subtitle: "ตรวจผลงาน จัดการนักเรียน และสำรองข้อมูล",
    name: "ครูทิว",
    studentId: "teacher",
  },
  {
    id: "viewer",
    icon: "👁️",
    title: "ผู้ชม",
    subtitle: "ชมแกลเลอรี่ผลงานนักเรียน",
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

  function enterAsViewer() {
    const viewer = loginRoles.find((role) => role.id === "viewer");
    onLogin?.({
      role: "viewer",
      studentId: viewer.studentId,
      name: viewer.name,
    });
  }

  return (
    <main className="login-standalone-v217" aria-label="หน้าเข้าสู่ระบบ WJD Digital Gallery">
      <div className="login-bg-overlay-v217" aria-hidden="true" />

      <section className="login-brand-v217">
        <div className="login-brand-mark-v217">WJD</div>
        <div>
          <strong>WJD DIGITAL GALLERY</strong>
          <small>LOGIN DEMO · PHASE ONLINE</small>
        </div>
      </section>

      <form className="login-card-v217" onSubmit={submitLogin}>
        <div className="login-kicker-v217">WJD DIGITAL GALLERY • LOGIN DEMO</div>
        <h1>เข้าสู่ระบบแกลเลอรี่</h1>
        <p className="login-subtitle-v217">
          เลือกบทบาทก่อนเข้าสู่ระบบ เพื่อเตรียมโครงสร้างสิทธิ์ผู้ใช้ก่อนเชื่อม Supabase Auth จริง
        </p>

        <div className="login-role-grid-v217">
          {loginRoles.map((role) => (
            <button
              key={role.id}
              type="button"
              className={`login-role-card-v217 ${selectedRole === role.id ? "active" : ""}`}
              onClick={() => setSelectedRole(role.id)}
            >
              <span className="login-role-icon-v217">{role.icon}</span>
              <strong>{role.title}</strong>
              <small>{role.subtitle}</small>
            </button>
          ))}
        </div>

        <div className="login-summary-v217">
          <span className="login-shield-v217">✅</span>
          <div>
            <strong>กำลังเข้าสู่ระบบในบทบาท: {selected.title}</strong>
            <small>ชื่อ Demo: {selected.name}</small>
          </div>
        </div>

        <div className="login-actions-v217">
          <button type="submit" className="login-primary-v217">เข้าสู่ระบบ Demo</button>
          <button type="button" className="login-secondary-v217" onClick={enterAsViewer}>เข้าชมแบบผู้เยี่ยมชม</button>
        </div>

        <div className="login-footer-note-v217">หน้าเข้าสู่ระบบต้นแบบสำหรับ Phase Online</div>
      </form>
    </main>
  );
}
