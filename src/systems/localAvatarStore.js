const STORAGE_KEY = "wjd-digital-gallery-avatar-v2053";

export const presetAvatars = Array.from({ length: 20 }, (_, index) => ({
  id: `avatar-${String(index + 1).padStart(2, "0")}`,
  label: `Avatar ${index + 1}`,
  image: `/assets/avatars/avatar-${String(index + 1).padStart(2, "0")}.png`,
}));

export function loadAvatarState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function saveAvatarState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state ?? {}));
}

export function normalizeAvatarValue(value) {
  if (!value) return "";
  if (typeof value !== "string") return "";
  if (value.startsWith("assets/")) return `/${value}`;
  return value;
}

export function getStudentAvatar(student, avatarState = {}) {
  if (!student) return "🎨";
  const saved = normalizeAvatarValue(avatarState?.[student.id]);
  return saved || student.avatar || "🎨";
}

export function setStudentAvatar(state, studentId, avatar) {
  const normalized = normalizeAvatarValue(avatar);
  if (!studentId || !normalized) return state ?? {};
  return {
    ...(state ?? {}),
    [studentId]: normalized,
  };
}

export function clearStudentAvatar(state, studentId) {
  const next = { ...(state ?? {}) };
  delete next[studentId];
  return next;
}
