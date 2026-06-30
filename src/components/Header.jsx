import React from "react";
import AvatarView from "./AvatarView.jsx";
import { getStudentAvatar } from "../systems/localAvatarStore.js";
import { getStudentById } from "../data/demoData.js";

export default function Header({ onNavigate, soundOn, onToggleSound, currentUser,
  avatarState, onToggleRole, onLogout }) {
  const myRoomStudentId = currentUser?.role === "teacher" ? "s1" : currentUser?.studentId ?? "s1";
  const headerStudent = getStudentById(myRoomStudentId);
  const headerAvatar = getStudentAvatar(headerStudent, avatarState);

  return (
    <header className="app-header">
      <button className="brand" onClick={() => onNavigate({ page: "home" })}>
        <span className="brand-mark">WJD</span>
        <span>
          <strong>Digital Gallery</strong>
          <small>v2.2.1 Supabase Wire</small>
        </span>
      </button>

      <nav className="top-nav" aria-label="เมนูหลัก">
        <button onClick={() => onNavigate({ page: "login" })}>เข้าสู่ระบบ</button>
        <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
        <button onClick={() => onNavigate({ page: "artist", studentId: myRoomStudentId })}>ห้องของฉัน</button>
        <button onClick={() => onNavigate({ page: "gallery" })}>แกลเลอรี่</button>
        <button onClick={() => onNavigate({ page: "upload" })}>อัปโหลด</button>
        <button onClick={() => onNavigate({ page: "shop" })}>ร้านครูทิว</button>
        <button onClick={() => onNavigate({ page: "missions" })}>ภารกิจ</button>
        <button onClick={() => onNavigate({ page: "portfolio", studentId: myRoomStudentId })}>Portfolio</button>
        <button onClick={() => onNavigate({ page: "teacher" })}>ครู</button>
        <button onClick={() => onNavigate({ page: "settings" })}>ตั้งค่า</button>
      </nav>

      <div className="header-tools-v205 header-tools-v2053">
        <button className="header-avatar-v2053" onClick={() => onNavigate({ page: "artist", studentId: myRoomStudentId })} title="เปิดห้องของฉัน">
          <AvatarView avatar={headerAvatar} alt={headerStudent.artistName} />
          <span>{headerStudent.artistName}</span>
        </button>
        <button className="role-toggle-v205" onClick={onToggleRole}>
          {currentUser?.role === "teacher" ? "ครู" : "นักเรียน"}
        </button>
        <button className="sound" onClick={onToggleSound}>
          {soundOn ? "🔊" : "🔇"}
        </button>
        <button className="sound logout-v211" onClick={onLogout}>
          ออก
        </button>
      </div>
    </header>
  );
}
