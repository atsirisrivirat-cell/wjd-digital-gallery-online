export const roles = { TEACHER: "teacher", STUDENT: "student", VIEWER: "viewer" };

export function canDeleteArtwork(user, artwork) {
  if (!user || !artwork) return false;
  if (user.role === roles.TEACHER) return true;
  if (user.role === roles.STUDENT && user.studentId === artwork.studentId) return true;
  return false;
}
