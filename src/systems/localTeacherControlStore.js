import { avatars, grades, getRooms, getStudentsByClassroom, shopItems } from "../data/demoData.js";

const STORAGE_KEY = "wjd-gallery-teacher-control-v2017";

export function createInitialStudentUsers() {
  return grades.flatMap((grade) =>
    getRooms(grade.id).flatMap((room) =>
      getStudentsByClassroom(room.id).map((student) => ({
        ...student,
        gradeId: grade.id,
        classroomId: room.id,
        status: "active",
        graduatedYear: "",
        points: student.points ?? 0,
        createdBy: "demo",
      }))
    )
  );
}

function migrateState(parsed) {
  const studentUsers = Array.isArray(parsed?.studentUsers) && parsed.studentUsers.length
    ? parsed.studentUsers.map((student) => ({
        ...student,
        status: student.status ?? "active",
        graduatedYear: student.graduatedYear ?? "",
        points: Number(student.points ?? 0),
        createdBy: student.createdBy ?? "demo",
      }))
    : createInitialStudentUsers();

  return {
    studentUsers,
    shopPrices: parsed?.shopPrices ?? {},
  };
}

export function loadTeacherControlState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const legacyRaw = localStorage.getItem("wjd-gallery-teacher-control-v2012");
    return migrateState(raw ? JSON.parse(raw) : (legacyRaw ? JSON.parse(legacyRaw) : {}));
  } catch (error) {
    console.warn("loadTeacherControlState error", error);
    return {
      studentUsers: createInitialStudentUsers(),
      shopPrices: {},
    };
  }
}

export function saveTeacherControlState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("saveTeacherControlState error", error);
  }
}

function getNextGradeId(gradeId) {
  if (gradeId === "m3") return "m4";
  if (gradeId === "m4") return "m5";
  if (gradeId === "m5") return "m6";
  return "graduated";
}

function getPromotedClassroomId(classroomId, nextGradeId) {
  const roomNo = Number(String(classroomId).split("-")[1] ?? 1);
  const nextGrade = grades.find((grade) => grade.id === nextGradeId);
  if (!nextGrade) return classroomId;
  const nextRoomNo = Math.min(roomNo, nextGrade.rooms);
  return `${nextGradeId}-${nextRoomNo}`;
}

function promoteOneStudent(student, year) {
  if (student.status === "deleted" || student.status === "graduated") return student;

  const nextGradeId = getNextGradeId(student.gradeId);
  if (nextGradeId === "graduated") {
    return {
      ...student,
      status: "graduated",
      graduatedYear: year,
    };
  }

  return {
    ...student,
    gradeId: nextGradeId,
    classroomId: getPromotedClassroomId(student.classroomId, nextGradeId),
  };
}

export function promoteStudents(state, academicYear) {
  const year = String(academicYear || "").trim() || "ไม่ระบุปีการศึกษา";

  return {
    ...state,
    studentUsers: state.studentUsers.map((student) => promoteOneStudent(student, year)),
  };
}

export function promoteStudentsByGrade(state, academicYear, gradeId) {
  const year = String(academicYear || "").trim() || "ไม่ระบุปีการศึกษา";

  return {
    ...state,
    studentUsers: state.studentUsers.map((student) =>
      student.gradeId === gradeId ? promoteOneStudent(student, year) : student
    ),
  };
}

export function addStudentUser(state, form) {
  const gradeId = form.gradeId || "m3";
  const classroomId = form.classroomId || `${gradeId}-1`;
  const now = Date.now();

  const newStudent = {
    id: `student-${now}`,
    gradeId,
    classroomId,
    name: String(form.name || "นักเรียนใหม่").trim(),
    artistName: String(form.artistName || form.name || "ศิลปินใหม่").trim(),
    avatar: form.avatar || avatars[0],
    points: Math.max(0, Number(form.points ?? 80)),
    status: "active",
    graduatedYear: "",
    createdBy: "teacher",
  };

  return {
    ...state,
    studentUsers: [newStudent, ...state.studentUsers],
  };
}

export function deleteStudentUser(state, studentId) {
  return {
    ...state,
    studentUsers: state.studentUsers.map((student) =>
      student.id === studentId ? { ...student, status: "deleted" } : student
    ),
  };
}

export function restoreStudentUser(state, studentId) {
  return {
    ...state,
    studentUsers: state.studentUsers.map((student) =>
      student.id === studentId ? { ...student, status: "active", graduatedYear: "" } : student
    ),
  };
}

export function adjustStudentPoints(state, studentId, amount) {
  return {
    ...state,
    studentUsers: state.studentUsers.map((student) =>
      student.id === studentId
        ? { ...student, points: Math.max(0, Number(student.points ?? 0) + Number(amount || 0)) }
        : student
    ),
  };
}

export function moveStudentToClassroom(state, studentId, gradeId, classroomId) {
  return {
    ...state,
    studentUsers: state.studentUsers.map((student) =>
      student.id === studentId
        ? { ...student, gradeId, classroomId, status: "active", graduatedYear: "" }
        : student
    ),
  };
}

export function setShopItemPrice(state, itemId, price) {
  const safePrice = Math.max(0, Number(price) || 0);
  return {
    ...state,
    shopPrices: {
      ...(state.shopPrices ?? {}),
      [itemId]: safePrice,
    },
  };
}

export function getEffectiveShopItems(shopPrices = {}) {
  return shopItems.map((item) => ({
    ...item,
    price: Number(shopPrices[item.id] ?? item.price),
    defaultPrice: item.price,
  }));
}

export function getManagedStudent(studentUsers, studentId) {
  return studentUsers.find((student) => student.id === studentId && student.status !== "deleted");
}
