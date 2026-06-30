import React, { useMemo, useState } from "react";
import { artMissionList, badgeCatalog, missionRules } from "../data/demoData.js";
import { isMissionCompleted } from "../systems/localMissionStore.js";

const missionTypes = ["ทั้งหมด", "สำรวจ", "ชื่นชม", "สร้างสรรค์", "แรงบันดาลใจ", "สะสมแต้ม"];

export default function MissionsPage({ onNavigate, missionState, onCompleteMission, onResetMissions }) {
  const [type, setType] = useState("ทั้งหมด");
  const [message, setMessage] = useState("");

  const visibleMissions = useMemo(() => {
    if (type === "ทั้งหมด") return artMissionList;
    return artMissionList.filter((mission) => mission.type === type);
  }, [type]);

  const completedCount = missionState.completed.length;
  const earnedBadgeIds = new Set((missionState.history ?? []).map((item) => item.badgeId));
  const progress = Math.round((completedCount / artMissionList.length) * 100);

  function handleComplete(mission) {
    const result = onCompleteMission(mission);
    setMessage(result.message);
  }

  function handleReset() {
    onResetMissions();
    setMessage("รีเซ็ตภารกิจ Demo แล้ว");
  }

  return (
    <main className="page missions-page-v208 missions-page-v265">
      <div className="breadcrumb-v202 shop-breadcrumb-v236">
        <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
        <span>›</span>
        <strong>ภารกิจศิลป์</strong>
      </div>

      <section className="missions-hero-image-v265 panel">
        <img src="/assets/missions/art-missions-hero.png" alt="ภาพส่วนหัวหน้าเมนูภารกิจศิลป์" />
        <div className="missions-hero-overlay-v265">
          <span className="kicker">ART MISSIONS</span>
          <h1>ภารกิจศิลป์ 15 ภารกิจ</h1>
          <p>
            ทำภารกิจสะสมแต้ม รับเหรียญรางวัล และสร้างแรงจูงใจในการชมผลงาน อัปโหลดงาน
            โดยไม่ผูกกับ Portfolio เพื่อให้ภารกิจเน้นการชมงาน สร้างงาน และตกแต่งห้อง
          </p>
          <div className="missions-hero-chips-v265">
            <span>ภารกิจทั้งหมด {artMissionList.length}</span>
            <span>สำเร็จแล้ว {completedCount}</span>
            <span>แต้มภารกิจ {missionState.points}</span>
            <span>เหรียญที่ได้รับ {earnedBadgeIds.size}</span>
          </div>
        </div>
      </section>

      <section className="missions-toolbar-v265 panel">
        <div className="missions-toolbar-copy-v265">
          <span className="kicker">MISSION HUB</span>
          <h2>กระดานภารกิจและความคืบหน้า</h2>
          <p>
            หน้านี้ออกแบบให้เป็นเมนูภารกิจหลัก คล้ายแนวหน้าร้านครูทิว โดยใช้ภาพหัวเมนูด้านบน
            แล้วค่อยแสดงรายการภารกิจ เหรียญ และประวัติการทำภารกิจด้านล่าง
          </p>
          <div className="missions-toolbar-actions-v265">
            <button className="primary" onClick={() => onNavigate({ page: "shop" })}>นำแต้มไปร้านครูทิว</button>
            <button className="mini-btn-v201" onClick={handleReset}>รีเซ็ตภารกิจ Demo</button>
          </div>
        </div>

        <div className="missions-toolbar-side-v265">
          <div className="mission-progress-card-v208 mission-progress-card-v265">
            <span>🎯</span>
            <strong>{progress}%</strong>
            <small>ความคืบหน้าภารกิจ</small>
            <div><i style={{ width: `${progress}%` }} /></div>
          </div>
          <div className="missions-stats-v208 missions-stats-v265">
            <article><span>✅</span><strong>{completedCount}</strong><small>ภารกิจสำเร็จ</small></article>
            <article><span>🎯</span><strong>{artMissionList.length}</strong><small>ภารกิจทั้งหมด</small></article>
            <article><span>💎</span><strong>{missionState.points}</strong><small>แต้มภารกิจ</small></article>
            <article><span>🏅</span><strong>{earnedBadgeIds.size}</strong><small>เหรียญที่ได้รับ</small></article>
          </div>
        </div>
      </section>

      <section className="missions-note-v208 missions-note-v265">
        <span>ℹ️</span>
        <p>{missionRules.note}</p>
        <button onClick={() => onNavigate({ page: "shop" })}>นำแต้มไปร้านค้าครูทิว</button>
      </section>

      <div className="missions-layout-v208 missions-layout-v265">
        <section className="panel">
          <div className="panel-title-row-v201">
            <div>
              <span className="kicker">MISSION BOARD</span>
              <h2>รายการภารกิจแบบกระชับ</h2>
            </div>
            <button className="mini-btn-v201" onClick={handleReset}>รีเซ็ต Demo</button>
          </div>

          <div className="mission-filter-v208 mission-filter-v265">
            {missionTypes.map((item) => (
              <button key={item} className={type === item ? "selected" : ""} onClick={() => setType(item)}>
                {item}
              </button>
            ))}
          </div>

          {message && <div className="mission-message-v208">{message}</div>}

          <div className="mission-list-v208 mission-list-v266">
            {visibleMissions.map((mission) => {
              const completed = isMissionCompleted(missionState, mission.id);
              const badge = badgeCatalog.find((item) => item.id === mission.badgeId);

              return (
                <article key={mission.id} className={completed ? "mission-card-v208 mission-card-v266 completed" : "mission-card-v208 mission-card-v266"}>
                  <div className="mission-icon-v208">{mission.emoji}</div>

                  <div className="mission-body-v208 mission-body-v266">
                    <span>{mission.type}</span>
                    <strong>{mission.title}</strong>
                    <p>{mission.description}</p>

                    <div className="mission-steps-compact-v266">
                      {mission.steps.slice(0, 3).map((step) => <small key={step}>{step}</small>)}
                    </div>

                    <div className="mission-reward-v208">
                      <b>💎 +{mission.reward} แต้ม</b>
                      <em>{badge?.emoji} {badge?.name}</em>
                    </div>
                  </div>

                  <button disabled={completed} onClick={() => handleComplete(mission)}>
                    {completed ? "สำเร็จแล้ว" : "ทำสำเร็จ Demo"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="missions-side-v208 missions-side-v265">
          <section className="panel">
            <span className="kicker">BADGE COLLECTION</span>
            <h2>เหรียญรางวัล</h2>
            <div className="badge-collection-v208">
              {badgeCatalog.map((badge) => {
                const earned = earnedBadgeIds.has(badge.id);
                return (
                  <article key={badge.id} className={earned ? "earned" : ""}>
                    <span>{badge.emoji}</span>
                    <strong>{badge.name}</strong>
                    <small>{earned ? "ได้รับแล้ว" : badge.rarity}</small>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="panel">
            <span className="kicker">MISSION HISTORY</span>
            <h2>ประวัติภารกิจ</h2>
            {missionState.history.length ? (
              <div className="mission-history-v208">
                {missionState.history.slice(0, 8).map((item) => (
                  <article key={item.id}>
                    <span>{item.emoji}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>+{item.reward} แต้ม</small>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-mission-v208">
                <span>🎯</span>
                <strong>ยังไม่มีภารกิจสำเร็จ</strong>
                <small>เริ่มทำภารกิจเพื่อสะสมแต้มและเหรียญ</small>
              </div>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}
