import React, { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import HomePage from "../pages/HomePage.jsx";
import GradePage from "../pages/GradePage.jsx";
import GalleryMenuPage from "../pages/GalleryMenuPage.jsx";
import ClassroomPage from "../pages/ClassroomPage.jsx";
import ArtistRoomPage from "../pages/ArtistRoomPage.jsx";
import RoadmapPage from "../pages/RoadmapPage.jsx";
import ManualPage from "../pages/ManualPage.jsx";
import UploadPage from "../pages/UploadPage.jsx";
import ShopPage from "../pages/ShopPage.jsx";
import MissionsPage from "../pages/MissionsPage.jsx";
import PortfolioPage from "../pages/PortfolioPage.jsx";
import TeacherDashboardPage from "../pages/TeacherDashboardPage.jsx";
import SettingsPage from "../pages/SettingsPage.jsx";
import RoomEditPage from "../pages/RoomEditPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import { setSoundEnabled } from "../systems/soundManager.js";
import { loadAvatarState, saveAvatarState, setStudentAvatar, clearStudentAvatar } from "../systems/localAvatarStore.js";
import { loadLocalArtworks, saveLocalArtworks } from "../systems/localArtworkStore.js";
import { applyEngagement, loadEngagements, saveEngagements } from "../systems/localEngagementStore.js";
import { buyShopItem, getAvailablePoints, loadShopState, saveShopState } from "../systems/localShopStore.js";
import { completeMission, loadMissionState, resetMissions, saveMissionState } from "../systems/localMissionStore.js";
import { shopRules } from "../data/demoData.js";
import {
  addStudentUser,
  adjustStudentPoints,
  deleteStudentUser,
  getEffectiveShopItems,
  getManagedStudent,
  loadTeacherControlState,
  moveStudentToClassroom,
  promoteStudents,
  promoteStudentsByGrade,
  restoreStudentUser,
  saveTeacherControlState,
  setShopItemPrice,
} from "../systems/localTeacherControlStore.js";
import {
  bringDecorationForward,
  bringDecorationToFront,
  clearStudentRoomStyle,
  getStudentRoomStyle,
  loadRoomStyleState,
  saveRoomStyleState,
  resetRoomDecorationPositions,
  resetRoomDecorationLayers,
  resetRoomDecorationScales,
  sendDecorationBackward,
  sendDecorationToBack,
  setRoomDecorationPlacement,
  setRoomDecorationPosition,
  setRoomDecorationScale,
  setRoomLayout,
  toggleRoomDecorationLock,
  unlockAllRoomDecorations,
  setRoomStyleItem,
  toggleFeaturedArtwork,
} from "../systems/localRoomStyleStore.js";

export default function App() {
  const [route, setRoute] = useState({ page: "login" });
  const [soundOn, setSoundOn] = useState(true);
  const [localArtworks, setLocalArtworks] = useState(() => loadLocalArtworks());
  const [engagements, setEngagements] = useState(() => loadEngagements());
  const [shopState, setShopState] = useState(() => loadShopState());
  const [missionState, setMissionState] = useState(() => loadMissionState());
  const [teacherControlState, setTeacherControlState] = useState(() => loadTeacherControlState());
  const [roomStyleState, setRoomStyleState] = useState(() => loadRoomStyleState());
  const [avatarState, setAvatarState] = useState(() => loadAvatarState());

  const [currentUser, setCurrentUser] = useState({
    role: "student",
    studentId: "s1",
    name: "นักเรียนตัวอย่าง",
  });

  useEffect(() => {
    saveLocalArtworks(localArtworks);
  }, [localArtworks]);

  useEffect(() => {
    saveEngagements(engagements);
  }, [engagements]);

  useEffect(() => {
    saveShopState(shopState);
  }, [shopState]);

  useEffect(() => {
    saveMissionState(missionState);
  }, [missionState]);

  useEffect(() => {
    saveTeacherControlState(teacherControlState);
  }, [teacherControlState]);

  useEffect(() => {
    saveRoomStyleState(roomStyleState);
  }, [roomStyleState]);

  useEffect(() => {
    saveAvatarState(avatarState);
  }, [avatarState]);

  const shopItemsForSale = getEffectiveShopItems(teacherControlState.shopPrices);

  function navigate(nextRoute) {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  }

  function addLocalArtwork(artwork) {
    setLocalArtworks((items) => [artwork, ...items]);
    navigate({ page: "classroom", classroomId: artwork.classroomId });
  }

  function deleteLocalArtwork(artworkId) {
    setLocalArtworks((items) => items.filter((item) => item.id !== artworkId));
  }

  function engageArtwork(artworkId, type) {
    setEngagements((items) => applyEngagement(items, artworkId, type));
  }

  function toggleRole() {
    setCurrentUser((user) => user.role === "teacher"
      ? { role: "student", studentId: "s1", name: "นักเรียนตัวอย่าง" }
      : { role: "teacher", studentId: "teacher", name: "ครูทิว" }
    );
  }

  function loginDemo(user) {
    setCurrentUser(user);
    navigate({ page: user.role === "viewer" ? "gallery" : "home" });
  }

  function logoutDemo() {
    setCurrentUser({ role: "viewer", studentId: "viewer", name: "ผู้ชมแกลเลอรี่" });
    navigate({ page: "login" });
  }

  function buyItem(item) {
    const availablePoints = getAvailablePoints({
      engagements,
      missionState,
      shopState,
      starterPoints: shopRules.starterPoints,
    });
    const result = buyShopItem({ item, shopState, availablePoints });
    if (result.ok) {
      setShopState(result.state);
    }
    return result;
  }

  function completeMissionDemo(mission) {
    const result = completeMission({ mission, missionState });
    if (result.ok) {
      setMissionState(result.state);
    }
    return result;
  }

  function resetMissionDemo() {
    setMissionState(resetMissions());
  }

  function resetDemoData() {
    setLocalArtworks([]);
    setEngagements({});
    setShopState({ purchased: [], spentPoints: 0, history: [] });
    setMissionState(resetMissions());
    setRoomStyleState({});
    setAvatarState({});
  }

  function setRoomItemDemo(studentId, item) {
    setRoomStyleState((state) => setRoomStyleItem(state, studentId, item));
  }

  function setRoomLayoutDemo(studentId, layoutId) {
    setRoomStyleState((state) => setRoomLayout(state, studentId, layoutId));
  }

  function setRoomDecorationPlacementDemo(studentId, itemId, placementId) {
    setRoomStyleState((state) => setRoomDecorationPlacement(state, studentId, itemId, placementId));
  }

  function setRoomDecorationPositionDemo(studentId, itemId, position) {
    setRoomStyleState((state) => setRoomDecorationPosition(state, studentId, itemId, position));
  }

  function resetRoomDecorationPositionsDemo(studentId) {
    setRoomStyleState((state) => resetRoomDecorationPositions(state, studentId));
  }

  function setRoomDecorationScaleDemo(studentId, itemId, scale) {
    setRoomStyleState((state) => setRoomDecorationScale(state, studentId, itemId, scale));
  }

  function resetRoomDecorationScalesDemo(studentId) {
    setRoomStyleState((state) => resetRoomDecorationScales(state, studentId));
  }

  function bringDecorationForwardDemo(studentId, itemId) {
    setRoomStyleState((state) => bringDecorationForward(state, studentId, itemId));
  }

  function sendDecorationBackwardDemo(studentId, itemId) {
    setRoomStyleState((state) => sendDecorationBackward(state, studentId, itemId));
  }

  function bringDecorationToFrontDemo(studentId, itemId) {
    setRoomStyleState((state) => bringDecorationToFront(state, studentId, itemId));
  }

  function sendDecorationToBackDemo(studentId, itemId) {
    setRoomStyleState((state) => sendDecorationToBack(state, studentId, itemId));
  }

  function resetRoomDecorationLayersDemo(studentId) {
    setRoomStyleState((state) => resetRoomDecorationLayers(state, studentId));
  }

  function toggleFeaturedArtworkDemo(studentId, artworkId) {
    setRoomStyleState((state) => toggleFeaturedArtwork(state, studentId, artworkId));
  }

  function clearRoomStyleDemo(studentId) {
    setRoomStyleState((state) => clearStudentRoomStyle(state, studentId));
  }

  function toggleRoomDecorationLockDemo(studentId, itemId) {
    setRoomStyleState((state) => toggleRoomDecorationLock(state, studentId, itemId));
  }

  function unlockAllRoomDecorationsDemo(studentId) {
    setRoomStyleState((state) => unlockAllRoomDecorations(state, studentId));
  }

  function setStudentAvatarDemo(studentId, avatar) {
    setAvatarState((state) => setStudentAvatar(state, studentId, avatar));
  }

  function clearStudentAvatarDemo(studentId) {
    setAvatarState((state) => clearStudentAvatar(state, studentId));
  }

  function promoteStudentsDemo(academicYear) {
    setTeacherControlState((state) => promoteStudents(state, academicYear));
  }

  function promoteStudentsByGradeDemo(gradeId, academicYear) {
    setTeacherControlState((state) => promoteStudentsByGrade(state, academicYear, gradeId));
  }

  function addStudentUserDemo(form) {
    setTeacherControlState((state) => addStudentUser(state, form));
  }

  function deleteStudentUserDemo(studentId) {
    setTeacherControlState((state) => deleteStudentUser(state, studentId));
  }

  function restoreStudentUserDemo(studentId) {
    setTeacherControlState((state) => restoreStudentUser(state, studentId));
  }

  function adjustStudentPointsDemo(studentId, amount) {
    setTeacherControlState((state) => adjustStudentPoints(state, studentId, amount));
  }

  function moveStudentToClassroomDemo(studentId, gradeId, classroomId) {
    setTeacherControlState((state) => moveStudentToClassroom(state, studentId, gradeId, classroomId));
  }

  function setShopItemPriceDemo(itemId, price) {
    setTeacherControlState((state) => setShopItemPrice(state, itemId, price));
  }

  function importDemoData(data) {
    setLocalArtworks(data.localArtworks ?? []);
    setEngagements(data.engagements ?? {});
    setShopState(data.shopState ?? { purchased: [], spentPoints: 0, history: [] });
    setMissionState(data.missionState ?? { completed: [], points: 0, history: [] });
    if (data.teacherControlState) {
      setTeacherControlState(data.teacherControlState);
    }
    if (data.roomStyleState) {
      setRoomStyleState(data.roomStyleState);
    }
    setAvatarState(data.avatarState ?? {});
  }

  const isLoginPage = route.page === "login";

  return (
    <div className={`app-shell ${route.page === "home" ? "route-home-v2023" : ""} ${isLoginPage ? "route-login-v217" : ""}`}>
      {!isLoginPage && (
        <Header
          avatarState={avatarState}
          onNavigate={navigate}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          currentUser={currentUser}
          onToggleRole={toggleRole}
          onLogout={logoutDemo}
        />
      )}

      {route.page === "login" && <LoginPage onLogin={loginDemo} onNavigate={navigate} />}
      {route.page === "home" && <HomePage onNavigate={navigate} />}
      {route.page === "gallery" && (
        <GalleryMenuPage
          onNavigate={navigate}
          localArtworks={localArtworks}
          engagements={engagements}
          onEngageArtwork={engageArtwork}
        />
      )}
      {route.page === "grade" && (
        <GradePage
          gradeId={route.gradeId}
          onNavigate={navigate}
          localArtworks={localArtworks}
          engagements={engagements}
        />
      )}
      {route.page === "classroom" && (
        <ClassroomPage
          classroomId={route.classroomId}
          onNavigate={navigate}
          avatarState={avatarState}
          localArtworks={localArtworks}
          currentUser={currentUser}
          engagements={engagements}
          shopState={shopState}
          missionState={missionState}
          onEngageArtwork={engageArtwork}
          onDeleteArtwork={deleteLocalArtwork}
        />
      )}
      {route.page === "artist" && (
        <ArtistRoomPage
          studentId={route.studentId ?? currentUser.studentId}
          onNavigate={navigate}
          localArtworks={localArtworks}
          currentUser={currentUser}
          managedStudent={getManagedStudent(teacherControlState.studentUsers, route.studentId ?? currentUser.studentId)}
          engagements={engagements}
          shopState={shopState}
          missionState={missionState}
          roomStyle={getStudentRoomStyle(roomStyleState, route.studentId ?? currentUser.studentId)}
          avatarState={avatarState}
          onSetStudentAvatar={setStudentAvatarDemo}
          onClearStudentAvatar={clearStudentAvatarDemo}
          onEngageArtwork={engageArtwork}
          onDeleteArtwork={deleteLocalArtwork}
        />
      )}
      {route.page === "roomedit" && (
        <RoomEditPage
          studentId={route.studentId ?? currentUser.studentId}
          onNavigate={navigate}
          localArtworks={localArtworks}
          shopState={shopState}
          shopItemsForSale={shopItemsForSale}
          roomStyle={getStudentRoomStyle(roomStyleState, route.studentId ?? currentUser.studentId)}
          onSetRoomItem={setRoomItemDemo}
          onSetRoomLayout={setRoomLayoutDemo}
          onSetRoomPlacement={setRoomDecorationPlacementDemo}
          onSetRoomPosition={setRoomDecorationPositionDemo}
          onSetRoomScale={setRoomDecorationScaleDemo}
          onResetRoomPositions={resetRoomDecorationPositionsDemo}
          onResetRoomScales={resetRoomDecorationScalesDemo}
          onBringForward={bringDecorationForwardDemo}
          onSendBackward={sendDecorationBackwardDemo}
          onBringToFront={bringDecorationToFrontDemo}
          onSendToBack={sendDecorationToBackDemo}
          onResetRoomLayers={resetRoomDecorationLayersDemo}
          onToggleRoomLock={toggleRoomDecorationLockDemo}
          onUnlockAllRoomLocks={unlockAllRoomDecorationsDemo}
          onToggleFeaturedArtwork={toggleFeaturedArtworkDemo}
          onClearRoomStyle={clearRoomStyleDemo}
        />
      )}
      {route.page === "upload" && (
        <UploadPage
          onNavigate={navigate}
          onAddArtwork={addLocalArtwork}
          avatarState={avatarState}
          currentUser={currentUser}
        />
      )}
      {route.page === "shop" && (
        <ShopPage
          onNavigate={navigate}
          currentUser={currentUser}
          engagements={engagements}
          missionState={missionState}
          shopState={shopState}
          shopItemsForSale={shopItemsForSale}
          onBuyItem={buyItem}
        />
      )}
      {route.page === "missions" && (
        <MissionsPage
          onNavigate={navigate}
          missionState={missionState}
          onCompleteMission={completeMissionDemo}
          onResetMissions={resetMissionDemo}
        />
      )}
      {route.page === "portfolio" && (
        <PortfolioPage
          studentId={route.studentId}
          currentUser={currentUser}
          localArtworks={localArtworks}
          onNavigate={navigate}
        />
      )}
      {route.page === "teacher" && (
        <TeacherDashboardPage
          onNavigate={navigate}
          currentUser={currentUser}
          localArtworks={localArtworks}
          engagements={engagements}
          shopState={shopState}
          missionState={missionState}
          teacherControlState={teacherControlState}
          avatarState={avatarState}
          shopItemsForSale={shopItemsForSale}
          onPromoteStudents={promoteStudentsDemo}
          onPromoteStudentsByGrade={promoteStudentsByGradeDemo}
          onAddStudentUser={addStudentUserDemo}
          onDeleteStudentUser={deleteStudentUserDemo}
          onRestoreStudentUser={restoreStudentUserDemo}
          onAdjustStudentPoints={adjustStudentPointsDemo}
          onMoveStudentToClassroom={moveStudentToClassroomDemo}
          onSetShopItemPrice={setShopItemPriceDemo}
          onDeleteArtwork={deleteLocalArtwork}
          onResetDemo={resetDemoData}
          onToggleRole={toggleRole}
        onLogout={logoutDemo}
        />
      )}
      {route.page === "settings" && (
        <SettingsPage
          onNavigate={navigate}
          currentUser={currentUser}
          soundOn={soundOn}
          onToggleSound={toggleSound}
          onToggleRole={toggleRole}
        onLogout={logoutDemo}
          localArtworks={localArtworks}
          engagements={engagements}
          shopState={shopState}
          missionState={missionState}
          teacherControlState={teacherControlState}
          roomStyleState={roomStyleState}
          avatarState={avatarState}
          onImportDemoData={importDemoData}
          onResetDemo={resetDemoData}
        />
      )}
      {route.page === "roadmap" && <RoadmapPage onNavigate={navigate} />}
      {route.page === "manual" && <ManualPage onNavigate={navigate} />}
      {!["login", "home", "gallery", "grade", "classroom", "artist", "roomedit", "upload", "shop", "missions", "portfolio", "teacher", "settings", "roadmap", "manual"].includes(route.page) && (
        <main className="page">
          <section className="title">
            <h1>WJD Digital Gallery v2.0</h1>
            <p>route ไม่ถูกต้อง ระบบกลับหน้าแรกได้จากปุ่มด้านบน</p>
          </section>
        </main>
      )}
    </div>
  );
}
