import React, { useMemo, useState } from "react";
import AvatarView from "../components/AvatarView.jsx";
import { getStudentAvatar } from "../systems/localAvatarStore.js";
import {
  avatars,
  grades,
  getArtworksByClassroom,
  getClassroomInfo,
  getRooms,
  artMissionList,
} from "../data/demoData.js";

function countEngagementPoints(engagements = {}) {
  return Object.values(engagements).reduce((sum, item) => sum + (item?.points ?? 0), 0);
}

function getGradeLabel(gradeId) {
  return grades.find((grade) => grade.id === gradeId)?.label ?? gradeId;
}

function getStatusLabel(status) {
  if (status === "graduated") return "จบแล้ว";
  if (status === "deleted") return "ถูกลบ";
  return "ใช้งาน";
}

export default function TeacherDashboardPage({
  onNavigate,
  currentUser,
  localArtworks = [],
  engagements = {},
  shopState,
  missionState,
  teacherControlState,
  avatarState = {},
  shopItemsForSale,
  onPromoteStudents,
  onPromoteStudentsByGrade,
  onAddStudentUser,
  onDeleteStudentUser,
  onRestoreStudentUser,
  onAdjustStudentPoints,
  onMoveStudentToClassroom,
  onSetShopItemPrice,
  onDeleteArtwork,
  onResetDemo,
  onToggleRole,
}) {
  const [message, setMessage] = useState("");
  const [academicYear, setAcademicYear] = useState("2569");
  const [promotionGrade, setPromotionGrade] = useState("all");
  const [studentQuery, setStudentQuery] = useState("");
  const [gradeFilter, setGradeFilter] = useState("all");
  const [classroomFilter, setClassroomFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("active");
  const [pointAmount, setPointAmount] = useState(10);
  const [moderationQuery, setModerationQuery] = useState("");
  const [moderationFilter, setModerationFilter] = useState("all");
  const [moveGrade, setMoveGrade] = useState("m3");
  const [moveClassroom, setMoveClassroom] = useState("m3-1");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [newStudent, setNewStudent] = useState({
    gradeId: "m3",
    classroomId: "m3-1",
    name: "",
    artistName: "",
    avatar: avatars[0],
    points: 80,
  });

  const studentUsers = teacherControlState.studentUsers ?? [];
  const activeStudents = studentUsers.filter((student) => student.status === "active");
  const graduatedStudents = studentUsers.filter((student) => student.status === "graduated");
  const deletedStudents = studentUsers.filter((student) => student.status === "deleted");
  const selectedStudent = studentUsers.find((student) => student.id === selectedStudentId);

  const classroomOptions = gradeFilter === "all"
    ? grades.flatMap((grade) => getRooms(grade.id))
    : getRooms(gradeFilter);

  const moveClassroomOptions = getRooms(moveGrade);
  const addClassroomOptions = getRooms(newStudent.gradeId);

  const visibleStudents = studentUsers
    .filter((student) => statusFilter === "all" ? true : student.status === statusFilter)
    .filter((student) => gradeFilter === "all" ? true : student.gradeId === gradeFilter)
    .filter((student) => classroomFilter === "all" ? true : student.classroomId === classroomFilter)
    .filter((student) => {
      const q = studentQuery.trim().toLowerCase();
      if (!q) return true;
      return [student.name, student.artistName, student.classroomId, student.gradeId, student.status, student.graduatedYear]
        .join(" ")
        .toLowerCase()
        .includes(q);
    })
    .slice(0, 80);

  const roomSummaries = useMemo(() => {
    return grades.flatMap((grade) =>
      getRooms(grade.id).map((room) => {
        const localCount = localArtworks.filter((artwork) => artwork.classroomId === room.id).length;
        const demoCount = getArtworksByClassroom(room.id).length;
        const votes = [...getArtworksByClassroom(room.id), ...localArtworks.filter((artwork) => artwork.classroomId === room.id)]
          .reduce((sum, artwork) => sum + Number(artwork.votes ?? 0) + Number(engagements?.[artwork.id]?.votes ?? 0), 0);

        return {
          ...room,
          totalArtwork: localCount + demoCount,
          localCount,
          demoCount,
          votes,
        };
      })
    );
  }, [localArtworks, engagements]);

  const totalLocalArtworks = localArtworks.length;
  const engagementPoints = countEngagementPoints(engagements);
  const completedMissions = missionState?.completed?.length ?? 0;
  const latestLocal = [...localArtworks].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const activeRoomCount = roomSummaries.filter((room) => room.totalArtwork > 0).length;
  const changedPrices = shopItemsForSale.filter((item) => Number(item.price) !== Number(item.defaultPrice ?? item.price)).length;
  const latestLocalFiltered = latestLocal
    .filter((artwork) => moderationFilter === "all" ? true : artwork.classroomId?.startsWith(`${moderationFilter}-`))
    .filter((artwork) => {
      const q = moderationQuery.trim().toLowerCase();
      if (!q) return true;
      return [artwork.title, artwork.technique, artwork.classroomId, artwork.studentId, artwork.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  const topRoomSummaries = [...roomSummaries]
    .sort((a, b) => (b.votes + b.totalArtwork * 8 + b.localCount * 18) - (a.votes + a.totalArtwork * 8 + a.localCount * 18))
    .slice(0, 8);
  const roomsWithLocalUploads = roomSummaries.filter((room) => room.localCount > 0).length;
  const workflowCards = [
    { id: "review", icon: "🖼️", title: "ตรวจผลงานใหม่", value: latestLocal.length, note: "เปิดห้อง / เปิดศิลปิน / ลบผลงาน local", target: ".moderation-panel-v2056" },
    { id: "students", icon: "🧑‍🎨", title: "จัดการนักเรียน", value: visibleStudents.length, note: "เพิ่ม ลบ กู้คืน ย้ายห้อง และแต้ม", target: ".student-management-panel-v2056" },
    { id: "rooms", icon: "🏛️", title: "ห้องที่มีอัปโหลด", value: roomsWithLocalUploads, note: "ติดตามห้องที่เริ่มใช้งานจริง", target: ".gallery-overview-panel-v2056" },
    { id: "shop", icon: "🛒", title: "ราคาที่ปรับแล้ว", value: changedPrices, note: "ควบคุมแต้มร้านครูทิว", target: ".shop-price-panel-v2012" },
  ];

  function handlePromote() {
    if (promotionGrade === "all") {
      onPromoteStudents(academicYear);
      setMessage(`เลื่อนชั้นทั้งระบบ Demo สำเร็จ ปีการศึกษา ${academicYear}`);
      return;
    }

    onPromoteStudentsByGrade(promotionGrade, academicYear);
    setMessage(`เลื่อนชั้นเฉพาะ ${getGradeLabel(promotionGrade)} สำเร็จ ปีการศึกษา ${academicYear}`);
  }

  function handleAddStudent(event) {
    event.preventDefault();
    if (!newStudent.name.trim()) {
      setMessage("กรุณากรอกชื่อนักเรียนก่อนเพิ่มยูสเซอร์");
      return;
    }
    onAddStudentUser(newStudent);
    setMessage(`เพิ่มยูสเซอร์ ${newStudent.artistName || newStudent.name} แล้ว`);
    setNewStudent((form) => ({ ...form, name: "", artistName: "" }));
  }

  function handleDeleteStudent(student) {
    const ok = window.confirm(`ต้องการลบยูสเซอร์ ${student.artistName} หรือไม่?`);
    if (!ok) return;
    onDeleteStudentUser(student.id);
    setMessage(`ลบยูสเซอร์ ${student.artistName} แล้ว`);
  }

  function handleRestoreStudent(student) {
    onRestoreStudentUser(student.id);
    setMessage(`กู้คืนยูสเซอร์ ${student.artistName} แล้ว`);
  }

  function handleAdjustPoints(student, direction) {
    const amount = Math.abs(Number(pointAmount) || 0);
    if (!amount) {
      setMessage("กรุณาระบุจำนวนแต้มก่อน");
      return;
    }
    onAdjustStudentPoints(student.id, direction === "add" ? amount : -amount);
    setMessage(`${direction === "add" ? "เพิ่ม" : "ลบ"}แต้ม ${amount} แต้ม ให้ ${student.artistName}`);
  }

  function handleMoveStudent() {
    if (!selectedStudent) {
      setMessage("กรุณาเลือกนักเรียนก่อนย้ายห้อง");
      return;
    }
    onMoveStudentToClassroom(selectedStudent.id, moveGrade, moveClassroom);
    setMessage(`ย้าย ${selectedStudent.artistName} ไป ${moveClassroom.toUpperCase()} แล้ว`);
  }

  function handlePriceChange(item, value) {
    onSetShopItemPrice(item.id, value);
    setMessage(`ปรับราคา ${item.name} เป็น ${value} แต้ม`);
  }

  function handleResetDemo() {
    const ok = window.confirm("ต้องการล้างข้อมูล Demo ในเครื่องนี้หรือไม่?");
    if (!ok) return;
    onResetDemo();
    setMessage("ล้างข้อมูล Demo ในเครื่องเรียบร้อยแล้ว");
  }

  return (
    <main className="page teacher-page-v2010 teacher-page-v2017 teacher-page-v2056 teacher-page-v2062">
      <section className="teacher-hero-v2010 teacher-hero-v2056 teacher-hero-v2062">
        <div className="breadcrumb-v202">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <strong>ระบบครู</strong>
        </div>

        <div className="teacher-hero-grid-v2010 teacher-hero-grid-v2056 teacher-hero-grid-v2062">
          <div>
            <span className="kicker">TEACHER CONTROL CENTER</span>
            <h1>ศูนย์ควบคุมครูทิว</h1>
            <p>
              จัดการยูสเซอร์รายห้อง เพิ่ม/ลบ/กู้คืนนักเรียน แจกแต้มแบบกำหนดเอง
              ย้ายห้อง เลื่อนชั้น และควบคุมราคาสินค้าร้านครูทิว
            </p>
          </div>

          <div className="teacher-mode-card-v2010 teacher-mode-card-v2062">
            <span>{currentUser?.role === "teacher" ? "👨‍🏫" : "🧑‍🎨"}</span>
            <strong>{currentUser?.role === "teacher" ? "โหมดครู" : "โหมดนักเรียน"}</strong>
            <small>{currentUser?.name}</small>
            <button onClick={onToggleRole}>
              {currentUser?.role === "teacher" ? "สลับเป็นนักเรียน" : "สลับเป็นครู"}
            </button>
          </div>
        </div>

        <div className="teacher-stats-v2010 teacher-stats-v2056 teacher-stats-v2062">
          <article><span>🧑‍🎨</span><strong>{activeStudents.length}</strong><small>ยูสเซอร์ใช้งาน</small></article>
          <article><span>🎓</span><strong>{graduatedStudents.length}</strong><small>จบแล้ว</small></article>
          <article><span>🗑️</span><strong>{deletedStudents.length}</strong><small>ถูกลบ</small></article>
          <article><span>⬆️</span><strong>{totalLocalArtworks}</strong><small>ผลงาน local</small></article>
          <article><span>💎</span><strong>{engagementPoints}</strong><small>แต้มกิจกรรม</small></article>
          <article><span>🎯</span><strong>{completedMissions}</strong><small>ภารกิจสำเร็จ</small></article>
          <article><span>🏛️</span><strong>{roomsWithLocalUploads}</strong><small>ห้องมีอัปโหลด</small></article>
          <article><span>🛒</span><strong>{changedPrices}</strong><small>ราคาที่ปรับ</small></article>
        </div>
      </section>

      {message && <section className="teacher-message-v2010 teacher-message-v2056 teacher-message-v2062">{message}</section>}

      <section className="teacher-workflow-board-v2062">
        <div className="teacher-board-title-v2062">
          <div>
            <span className="kicker">TEACHER WORKFLOW</span>
            <h2>งานที่ครูต้องดูวันนี้</h2>
            <p>รวมจุดสำคัญสำหรับตรวจผลงาน จัดการนักเรียน และติดตามห้องที่เริ่มใช้งาน</p>
          </div>
          <button onClick={() => onNavigate({ page: "upload" })}>+ ทดสอบอัปโหลด</button>
        </div>

        <div className="teacher-workflow-grid-v2062">
          {workflowCards.map((card) => (
            <article key={card.id} onClick={() => document.querySelector(card.target)?.scrollIntoView({ behavior: "smooth" })}>
              <span>{card.icon}</span>
              <div>
                <strong>{card.title}</strong>
                <small>{card.note}</small>
              </div>
              <b>{card.value}</b>
            </article>
          ))}
        </div>
      </section>

      <section className="teacher-control-hub-v2056 teacher-control-hub-v2062">
        <article onClick={() => document.querySelector(".student-management-panel-v2056")?.scrollIntoView({ behavior: "smooth" })}>
          <span>🧑‍🎨</span>
          <strong>จัดการนักเรียน</strong>
          <small>{activeStudents.length} คนใช้งาน · {visibleStudents.length} คนในตัวกรอง</small>
        </article>
        <article onClick={() => document.querySelector(".promotion-panel-v2012")?.scrollIntoView({ behavior: "smooth" })}>
          <span>🎓</span>
          <strong>เลื่อนชั้น</strong>
          <small>ม.3–ม.6 / จบการศึกษา</small>
        </article>
        <article onClick={() => document.querySelector(".shop-price-panel-v2012")?.scrollIntoView({ behavior: "smooth" })}>
          <span>🛒</span>
          <strong>ร้านค้า</strong>
          <small>{shopItemsForSale.length} ไอเทม · ปรับราคา {changedPrices} รายการ</small>
        </article>
        <article onClick={() => document.querySelector(".moderation-panel-v2056")?.scrollIntoView({ behavior: "smooth" })}>
          <span>🖼️</span>
          <strong>ตรวจผลงาน</strong>
          <small>{latestLocal.length} ผลงาน local</small>
        </article>
        <article onClick={() => document.querySelector(".gallery-overview-panel-v2056")?.scrollIntoView({ behavior: "smooth" })}>
          <span>🏛️</span>
          <strong>ภาพรวมแกลเลอรี่</strong>
          <small>{activeRoomCount} ห้องมีผลงาน</small>
        </article>
      </section>

      <section className="teacher-tools-v2010 teacher-tools-v2056 teacher-tools-v2062">
        <button onClick={() => onNavigate({ page: "artist", studentId: currentUser?.role === "teacher" ? "s1" : currentUser?.studentId ?? "s1" })}>🏠 ห้องของตนเอง</button>
        <button onClick={() => onNavigate({ page: "upload" })}>⬆️ ไปหน้าอัปโหลด</button>
        <button onClick={() => onNavigate({ page: "shop" })}>🛒 ดูร้านค้าครูทิว</button>
        <button onClick={() => onNavigate({ page: "portfolio" })}>📄 สร้าง Portfolio</button>
        <button className="danger-v2010" onClick={handleResetDemo}>ล้างข้อมูล Demo</button>
      </section>

      <section className="teacher-admin-grid-v2017 teacher-admin-grid-v2056 teacher-admin-grid-v2062">
        <article className="panel promotion-panel-v2012 teacher-gold-panel-v2056">
          <span className="kicker">PROMOTION SYSTEM</span>
          <h2>เลื่อนชั้น / จบการศึกษา</h2>
          <p>
            เลือกเลื่อนชั้นทั้งระบบ หรือเลื่อนเฉพาะระดับชั้น เช่น ม.3 ขึ้น ม.4
            ส่วน ม.6 จะบันทึกเป็น “จบแล้วปีการศึกษา...”
          </p>

          <div className="teacher-form-grid-v2017">
            <label>
              ปีการศึกษาที่จบ
              <input value={academicYear} onChange={(event) => setAcademicYear(event.target.value)} />
            </label>
            <label>
              เลื่อนชั้น
              <select value={promotionGrade} onChange={(event) => setPromotionGrade(event.target.value)}>
                <option value="all">ทั้งระบบ</option>
                {grades.map((grade) => <option key={grade.id} value={grade.id}>{grade.label}</option>)}
              </select>
            </label>
          </div>

          <button className="primary" onClick={handlePromote}>ดำเนินการเลื่อนชั้น Demo</button>
        </article>

        <article className="panel add-student-panel-v2017 teacher-gold-panel-v2056">
          <span className="kicker">ADD STUDENT USER</span>
          <h2>เพิ่มยูสเซอร์นักเรียน</h2>
          <form onSubmit={handleAddStudent}>
            <div className="teacher-form-grid-v2017">
              <label>
                ระดับชั้น
                <select
                  value={newStudent.gradeId}
                  onChange={(event) => {
                    const gradeId = event.target.value;
                    setNewStudent((form) => ({ ...form, gradeId, classroomId: `${gradeId}-1` }));
                  }}
                >
                  {grades.map((grade) => <option key={grade.id} value={grade.id}>{grade.label}</option>)}
                </select>
              </label>
              <label>
                ห้อง
                <select
                  value={newStudent.classroomId}
                  onChange={(event) => setNewStudent((form) => ({ ...form, classroomId: event.target.value }))}
                >
                  {addClassroomOptions.map((room) => <option key={room.id} value={room.id}>{room.label}</option>)}
                </select>
              </label>
              <label>
                ชื่อนักเรียน
                <input value={newStudent.name} onChange={(event) => setNewStudent((form) => ({ ...form, name: event.target.value }))} />
              </label>
              <label>
                ชื่อศิลปิน
                <input value={newStudent.artistName} onChange={(event) => setNewStudent((form) => ({ ...form, artistName: event.target.value }))} />
              </label>
              <label>
                Avatar
                <select value={newStudent.avatar} onChange={(event) => setNewStudent((form) => ({ ...form, avatar: event.target.value }))}>
                  {avatars.map((avatar) => <option key={avatar} value={avatar}>{avatar}</option>)}
                </select>
              </label>
              <label>
                แต้มเริ่มต้น
                <input type="number" min="0" value={newStudent.points} onChange={(event) => setNewStudent((form) => ({ ...form, points: Number(event.target.value) }))} />
              </label>
            </div>
            <button className="primary" type="submit">เพิ่มยูสเซอร์นักเรียน</button>
          </form>
        </article>

        <article className="panel move-student-panel-v2017 teacher-gold-panel-v2056">
          <span className="kicker">MOVE CLASSROOM</span>
          <h2>ย้ายห้องนักเรียน</h2>
          <div className="teacher-form-grid-v2017">
            <label>
              เลือกนักเรียน
              <select value={selectedStudentId} onChange={(event) => setSelectedStudentId(event.target.value)}>
                <option value="">เลือกนักเรียน</option>
                {studentUsers.filter((student) => student.status !== "deleted").slice(0, 160).map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.artistName} · {student.classroomId.toUpperCase()} · {getStatusLabel(student.status)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              ย้ายไปชั้น
              <select
                value={moveGrade}
                onChange={(event) => {
                  const gradeId = event.target.value;
                  setMoveGrade(gradeId);
                  setMoveClassroom(`${gradeId}-1`);
                }}
              >
                {grades.map((grade) => <option key={grade.id} value={grade.id}>{grade.label}</option>)}
              </select>
            </label>
            <label>
              ย้ายไปห้อง
              <select value={moveClassroom} onChange={(event) => setMoveClassroom(event.target.value)}>
                {moveClassroomOptions.map((room) => <option key={room.id} value={room.id}>{room.label}</option>)}
              </select>
            </label>
          </div>
          <button className="primary" onClick={handleMoveStudent}>ย้ายห้องนักเรียน</button>
        </article>
      </section>

      <div className="teacher-layout-v2010 teacher-layout-v2017 teacher-layout-v2062">
        <section className="panel student-management-panel-v2056 teacher-gold-panel-v2056">
          <div className="panel-title-row-v201">
            <div>
              <span className="kicker">STUDENT USER MANAGEMENT</span>
              <h2>จัดการยูสเซอร์นักเรียนรายห้อง</h2>
            </div>
          </div>

          <div className="teacher-filter-bar-v2017">
            <input
              className="student-search-v2012"
              value={studentQuery}
              onChange={(event) => setStudentQuery(event.target.value)}
              placeholder="ค้นหาชื่อ / ห้อง / สถานะ"
            />
            <select value={gradeFilter} onChange={(event) => { setGradeFilter(event.target.value); setClassroomFilter("all"); }}>
              <option value="all">ทุกระดับชั้น</option>
              {grades.map((grade) => <option key={grade.id} value={grade.id}>{grade.label}</option>)}
            </select>
            <select value={classroomFilter} onChange={(event) => setClassroomFilter(event.target.value)}>
              <option value="all">ทุกห้อง</option>
              {classroomOptions.map((room) => <option key={room.id} value={room.id}>{room.label}</option>)}
            </select>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="active">ใช้งาน</option>
              <option value="graduated">จบแล้ว</option>
              <option value="deleted">ถูกลบ</option>
              <option value="all">ทั้งหมด</option>
            </select>
            <label className="point-input-v2017">
              จำนวนแต้ม
              <input type="number" min="0" value={pointAmount} onChange={(event) => setPointAmount(event.target.value)} />
            </label>
          </div>

          <div className="teacher-list-summary-v2062">
            <span>แสดง {visibleStudents.length} คน</span>
            <span>ใช้งาน {activeStudents.length}</span>
            <span>จบแล้ว {graduatedStudents.length}</span>
            <span>ถูกลบ {deletedStudents.length}</span>
          </div>

          <div className="student-user-list-v2012 student-user-list-v2017 student-user-list-v2062">
            {visibleStudents.map((student) => (
              <article key={student.id} className={student.status === "graduated" ? "graduated" : student.status === "deleted" ? "deleted" : ""}>
                <AvatarView avatar={getStudentAvatar(student, avatarState)} alt={student.artistName} className="teacher-student-avatar-v2056" />
                <div>
                  <strong>{student.artistName}</strong>
                  <small>
                    {student.name} · {getGradeLabel(student.gradeId)} · {student.classroomId.toUpperCase()} · {getStatusLabel(student.status)}
                    {student.status === "graduated" ? ` · ปีการศึกษา ${student.graduatedYear}` : ""}
                  </small>
                </div>
                <b>💎 {student.points}</b>
                <div className="student-actions-v2012">
                  <button onClick={() => onNavigate({ page: "artist", studentId: student.id })}>เปิดห้อง</button>
                  <button onClick={() => handleAdjustPoints(student, "add")}>+แต้ม</button>
                  <button onClick={() => handleAdjustPoints(student, "minus")}>-แต้ม</button>
                  {student.status === "deleted" ? (
                    <button onClick={() => handleRestoreStudent(student)}>กู้คืน</button>
                  ) : (
                    <button className="danger-v2010" onClick={() => handleDeleteStudent(student)}>ลบ</button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="teacher-side-v2010">
          <section className="panel shop-price-panel-v2012 teacher-gold-panel-v2056">
            <span className="kicker">SHOP PRICE CONTROL</span>
            <h2>ควบคุมราคาสินค้าร้านครูทิว</h2>
            <div className="price-control-list-v2012">
              {shopItemsForSale.map((item) => (
                <label key={item.id}>
                  <span className="teacher-shop-thumb-v2056">{item.image ? <img src={item.image} alt={item.name} /> : item.emoji}</span>
                  <b>{item.name}</b>
                  <small>ราคาเดิม {item.defaultPrice ?? item.price} แต้ม</small>
                  <input
                    type="number"
                    min="0"
                    value={item.price}
                    onChange={(event) => handlePriceChange(item, event.target.value)}
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="panel gallery-overview-panel-v2056 teacher-gold-panel-v2056">
            <span className="kicker">GALLERY OVERVIEW</span>
            <h2>สรุปห้องแกลเลอรี่</h2>
            <div className="teacher-room-list-v2010">
              {topRoomSummaries.map((room) => (
                  <button key={room.id} onClick={() => onNavigate({ page: "classroom", classroomId: room.id })}>
                    <span>{room.coverEmoji}</span>
                    <b>{room.label}</b>
                    <small>{room.totalArtwork} ผลงาน · local {room.localCount} · {room.votes} โหวต</small>
                  </button>
                ))}
            </div>
          </section>

          <section className="panel moderation-panel-v2056 moderation-panel-v2062 teacher-gold-panel-v2056">
            <span className="kicker">MODERATION</span>
            <h2>ผลงานที่อัปโหลดในเครื่อง</h2>
            <p className="teacher-panel-note-v2062">ใช้สำหรับตรวจภาพ ทดลองเปิดห้อง/ศิลปิน และลบผลงานที่ไม่ต้องการใน Demo</p>

            <div className="moderation-filter-v2062">
              <input
                value={moderationQuery}
                onChange={(event) => setModerationQuery(event.target.value)}
                placeholder="ค้นหาชื่อผลงาน / เทคนิค / ห้อง..."
              />
              <select value={moderationFilter} onChange={(event) => setModerationFilter(event.target.value)}>
                <option value="all">ทุกระดับ</option>
                {grades.map((grade) => <option key={grade.id} value={grade.id}>{grade.label}</option>)}
              </select>
            </div>

            {latestLocalFiltered.length ? (
              <div className="mini-moderation-list-v2012 mini-moderation-list-v2062">
                {latestLocalFiltered.slice(0, 12).map((artwork) => {
                  const classroom = getClassroomInfo(artwork.classroomId);
                  return (
                    <article key={artwork.id}>
                      <span className="teacher-art-thumb-v2056 teacher-art-thumb-v2062">{artwork.imageDataUrl ? <img src={artwork.imageDataUrl} alt={artwork.title} /> : artwork.emoji}</span>
                      <div>
                        <strong>{artwork.title}</strong>
                        <small>{classroom.label} · {artwork.technique}</small>
                        {artwork.uploadMeta?.compressedSize && <em>ไฟล์หลังย่อประมาณ {(artwork.uploadMeta.compressedSize / 1024).toFixed(0)} KB</em>}
                      </div>
                      <div className="moderation-actions-v2062">
                        <button onClick={() => onNavigate({ page: "classroom", classroomId: artwork.classroomId })}>เปิดห้อง</button>
                        <button onClick={() => onNavigate({ page: "artist", studentId: artwork.studentId })}>ศิลปิน</button>
                        <button className="danger-v2010" onClick={() => onDeleteArtwork(artwork.id)}>ลบ</button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="teacher-empty-v2010 teacher-empty-v2062">
                <span>🖼️</span>
                <strong>ยังไม่มีผลงานตามตัวกรอง</strong>
                <small>ทดสอบจากหน้าอัปโหลด หรือเปลี่ยนตัวกรอง</small>
              </div>
            )}
          </section>

          <section className="panel system-status-panel-v2056 teacher-gold-panel-v2056">
            <span className="kicker">SYSTEM STATUS</span>
            <h2>สถานะระบบ</h2>
            <div className="system-status-v2010">
              <article><span>✅</span><strong>เพิ่มยูสเซอร์</strong><small>ครูเพิ่มนักเรียน Demo ได้</small></article>
              <article><span>✅</span><strong>ย้ายห้อง</strong><small>จัดการระดับ/ห้องได้</small></article>
              <article><span>✅</span><strong>เลื่อนชั้นเฉพาะระดับ</strong><small>รองรับ ม.3–ม.6</small></article>
              <article><span>✅</span><strong>แต้มกำหนดเอง</strong><small>เพิ่ม/ลบตามจำนวนที่ตั้ง</small></article>
              <article><span>🎯</span><strong>{artMissionList.length} ภารกิจ</strong><small>กระดานภารกิจศิลป์</small></article>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
