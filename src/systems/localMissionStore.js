const STORAGE_KEY = "wjd-gallery-missions-v208";

export function loadMissionState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { completed: [], points: 0, history: [] };
  } catch (error) {
    console.warn("loadMissionState error", error);
    return { completed: [], points: 0, history: [] };
  }
}

export function saveMissionState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("saveMissionState error", error);
  }
}

export function completeMission({ mission, missionState }) {
  if (!mission) return { ok: false, message: "ไม่พบภารกิจ", state: missionState };
  if ((missionState?.completed ?? []).includes(mission.id)) {
    return { ok: false, message: "ภารกิจนี้สำเร็จแล้ว", state: missionState };
  }

  const nextState = {
    completed: [...(missionState?.completed ?? []), mission.id],
    points: (missionState?.points ?? 0) + mission.reward,
    history: [
      {
        id: `mission-${Date.now()}`,
        missionId: mission.id,
        title: mission.title,
        emoji: mission.emoji,
        reward: mission.reward,
        badgeId: mission.badgeId,
        createdAt: new Date().toISOString(),
      },
      ...(missionState?.history ?? []),
    ],
  };

  return { ok: true, message: `สำเร็จ: ${mission.title} ได้รับ +${mission.reward} แต้ม`, state: nextState };
}

export function resetMissions() {
  return { completed: [], points: 0, history: [] };
}

export function isMissionCompleted(missionState, missionId) {
  return (missionState?.completed ?? []).includes(missionId);
}

export function getEarnedBadgeIds(missionState) {
  return (missionState?.history ?? [])
    .map((item) => item.badgeId)
    .filter(Boolean);
}
