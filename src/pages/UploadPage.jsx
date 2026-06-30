import React, { useMemo, useState } from "react";

const IMAGE_COMPRESSION_POLICY_V2098 = {
  format: "WebP",
  maxWidth: 1600,
  targetMinKB: 400,
  targetMaxKB: 500,
  normalRange: "350–450 KB",
  detailedRange: "500–600 KB",
  specialMaxKB: 700,
};

function getImagePolicyTextV2098() {
  return `นโยบายรูป: ${IMAGE_COMPRESSION_POLICY_V2098.format} · กว้างไม่เกิน ${IMAGE_COMPRESSION_POLICY_V2098.maxWidth}px · เป้าหมาย ${IMAGE_COMPRESSION_POLICY_V2098.targetMinKB}–${IMAGE_COMPRESSION_POLICY_V2098.targetMaxKB} KB/รูป`;
}

import { avatars, grades, getRooms, getStudentsByClassroom } from "../data/demoData.js";
import { createLocalArtwork } from "../systems/localArtworkStore.js";
import AvatarView from "../components/AvatarView.jsx";
import { getStudentAvatar } from "../systems/localAvatarStore.js";

const emojiOptions = ["🖼️", "🎨", "🌈", "🌸", "🐱", "🤖", "🌅", "🏛️", "✏️", "🇹🇭"];
const techniqueOptions = ["สีโปสเตอร์", "สีน้ำ", "สื่อผสม", "ดิจิทัลอาร์ต", "AI Remix", "ภาพถ่าย", "ดินสอแรเงา", "ภาพพิมพ์"];

const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;
const TARGET_IMAGE_SIZE = 1 * 1024 * 1024;
const MAX_IMAGE_EDGE = 1600;
const MAX_TITLE_LENGTH = 60;
const MAX_DESCRIPTION_LENGTH = 220;

function getByteSizeFromDataUrl(dataUrl) {
  const base64 = String(dataUrl).split(",")[1] ?? "";
  return Math.round((base64.length * 3) / 4);
}

function getSizeLabel(bytes) {
  if (!bytes) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("อ่านไฟล์ไม่สำเร็จ"));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("ไม่สามารถเปิดรูปภาพนี้ได้"));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

async function compressImageFile(file) {
  const img = await readImageFile(file);
  const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", { alpha: false });
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, width, height);
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(img, 0, 0, width, height);

  let quality = 0.84;
  let dataUrl = canvas.toDataURL("image/jpeg", quality);
  let size = getByteSizeFromDataUrl(dataUrl);

  while (size > TARGET_IMAGE_SIZE && quality > 0.62) {
    quality = Math.max(0.62, quality - 0.06);
    dataUrl = canvas.toDataURL("image/jpeg", quality);
    size = getByteSizeFromDataUrl(dataUrl);
  }

  return {
    dataUrl,
    originalSize: file.size,
    compressedSize: size,
    width,
    height,
    quality,
    fileName: file.name,
  };
}

function StepBadge({ number, title, active, done }) {
  const stateClass = done ? "done" : active ? "active" : "idle";
  const isLightStep = done || !active;
  const labelStyle = {
    color: isLightStep ? "#071c30" : "#fff8df",
    opacity: 1,
    visibility: "visible",
    textShadow: isLightStep ? "none" : "0 2px 8px rgba(0,0,0,.45)",
    fontWeight: 1000,
    mixBlendMode: "normal",
    filter: "none",
  };
  const numberStyle = {
    color: "#071c30",
    opacity: 1,
    visibility: "visible",
    textShadow: "none",
    fontWeight: 1000,
    mixBlendMode: "normal",
    filter: "none",
  };
  return (
    <div
      className={`upload-step-badge-v2052 upload-step-badge-v2061 upload-step-badge-v2087 upload-step-badge-v2088 upload-step-badge-v2089 ${active ? "active" : ""} ${done ? "done" : ""} ${stateClass}`}
      data-step-number={number}
      data-step-title={title}
    >
      <span className="upload-step-number-v2088 upload-step-number-v2089" style={numberStyle}>{done ? "✓" : number}</span>
      <strong className="upload-step-label-v2088 upload-step-label-v2089" style={labelStyle}>{title}</strong>
    </div>
  );
}

function ChecklistItem({ done, text }) {
  return (
    <li className={done ? "done" : ""}>
      <span>{done ? "✓" : "•"}</span>
      {text}
    </li>
  );
}

export default function UploadPage({ onNavigate, onAddArtwork, currentUser, avatarState = {} }) {
  const [gradeId, setGradeId] = useState("m5");
  const rooms = useMemo(() => getRooms(gradeId), [gradeId]);
  const [classroomId, setClassroomId] = useState("m5-1");
  const students = useMemo(() => getStudentsByClassroom(classroomId), [classroomId]);

  const firstStudent = students[0]?.id ?? "s1";
  const [studentId, setStudentId] = useState(currentUser?.role === "student" ? currentUser.studentId : firstStudent);
  const [title, setTitle] = useState("");
  const [technique, setTechnique] = useState("สีโปสเตอร์");
  const [description, setDescription] = useState("");
  const [emoji, setEmoji] = useState("🖼️");
  const [imageDataUrl, setImageDataUrl] = useState("");
  const [compressionInfo, setCompressionInfo] = useState(null);
  const [isCompressing, setIsCompressing] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [error, setError] = useState("");

  function handleGradeChange(nextGradeId) {
    const nextRooms = getRooms(nextGradeId);
    const nextClassroomId = nextRooms[0]?.id ?? `${nextGradeId}-1`;
    setGradeId(nextGradeId);
    setClassroomId(nextClassroomId);
    const nextStudents = getStudentsByClassroom(nextClassroomId);
    setStudentId(currentUser?.role === "student" ? currentUser.studentId : nextStudents[0]?.id ?? "s1");
  }

  function handleClassroomChange(nextClassroomId) {
    setClassroomId(nextClassroomId);
    const nextStudents = getStudentsByClassroom(nextClassroomId);
    setStudentId(currentUser?.role === "student" ? currentUser.studentId : nextStudents[0]?.id ?? "s1");
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0];
    setError("");
    setSubmitMessage("");
    setCompressionInfo(null);

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("รองรับเฉพาะไฟล์รูปภาพเท่านั้น เช่น JPG, PNG, WEBP");
      return;
    }
    if (file.size > MAX_UPLOAD_SIZE) {
      setError(`ไฟล์ใหญ่เกินไป: ${getSizeLabel(file.size)} · แนะนำไม่เกิน 5 MB`);
      return;
    }

    try {
      setIsCompressing(true);
      const result = await compressImageFile(file);
      setImageDataUrl(result.dataUrl);
      setCompressionInfo(result);
      setSubmitMessage("ย่อรูปสำเร็จ พร้อมบันทึกเข้า Gallery");
    } catch (error) {
      console.warn(error);
      setError("ย่อ/บีบอัดรูปไม่สำเร็จ กรุณาเลือกรูปภาพอื่น");
    } finally {
      setIsCompressing(false);
    }
  }

  function clearSelectedImage() {
    setImageDataUrl("");
    setCompressionInfo(null);
    setSubmitMessage("ลบรูปตัวอย่างแล้ว ระบบจะใช้สัญลักษณ์สำรองแทน");
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitMessage("");

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle) {
      setError("กรุณาใส่ชื่อผลงานก่อนบันทึก");
      return;
    }
    if (cleanTitle.length > MAX_TITLE_LENGTH) {
      setError(`ชื่อผลงานยาวเกินไป แนะนำไม่เกิน ${MAX_TITLE_LENGTH} ตัวอักษร`);
      return;
    }
    if (cleanDescription.length > MAX_DESCRIPTION_LENGTH) {
      setError(`คำอธิบายยาวเกินไป แนะนำไม่เกิน ${MAX_DESCRIPTION_LENGTH} ตัวอักษร`);
      return;
    }
    if (isCompressing) {
      setError("ระบบกำลังย่อรูป กรุณารอสักครู่");
      return;
    }

    const artwork = createLocalArtwork({
      classroomId,
      studentId,
      title: cleanTitle,
      technique,
      description: cleanDescription,
      emoji,
      imageDataUrl,
      uploadMeta: compressionInfo ? {
        originalSize: compressionInfo.originalSize,
        compressedSize: compressionInfo.compressedSize,
        width: compressionInfo.width,
        height: compressionInfo.height,
        fileName: compressionInfo.fileName,
      } : null,
    });

    setSubmitMessage("บันทึกผลงานแล้ว กำลังไปยังห้อง Gallery");
    onAddArtwork(artwork);
  }

  const selectedStudent = students.find((student) => student.id === studentId) ?? students[0];
  const selectedAvatar = getStudentAvatar(selectedStudent, avatarState);
  const step1Done = Boolean(classroomId && studentId);
  const step2Done = Boolean(title.trim() && technique && title.trim().length <= MAX_TITLE_LENGTH && description.trim().length <= MAX_DESCRIPTION_LENGTH);
  const step3Done = Boolean(imageDataUrl || emoji);
  const canSubmit = step1Done && step2Done && !isCompressing;
  const titleCount = title.trim().length;
  const descriptionCount = description.trim().length;

  return (
    <main className="page upload-page-v205 upload-page-v2052 upload-page-v2061 upload-page-v2088 upload-page-v2098">
      <section className="upload-hero-v205 upload-hero-v2052 upload-hero-v2061">
        <div className="breadcrumb-v202 upload-breadcrumb-v2052">
          <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
          <span>›</span>
          <strong>อัปโหลดผลงาน</strong>
        </div>

        <div className="upload-hero-grid-v2052 upload-hero-grid-v2061">
          <div>
            <span className="kicker">UPLOAD FINAL FLOW</span>
            <h1>ส่งผลงานเข้า Gallery</h1>
            <p>
              หน้าอัปโหลดเวอร์ชันพร้อมใช้งานจริงขึ้น: ตรวจไฟล์ ย่อรูป แสดงสถานะ และมี Checklist ก่อนบันทึก
            </p>
          </div>

          <div className="upload-hero-card-v2052 upload-hero-card-v2061">
            <strong>Demo Upload</strong>
            <small>ไฟล์ต้นฉบับไม่เกิน 5 MB · ระบบย่อให้เบาก่อนบันทึก</small>
            <span>🖼️</span>
          </div>
        </div>

        <div className="upload-steps-v2052 upload-steps-v2061">
          <StepBadge number="1" title="เลือกห้อง/ศิลปิน" active done={step1Done} />
          <StepBadge number="2" title="กรอกข้อมูลผลงาน" active={step1Done} done={step2Done} />
          <StepBadge number="3" title="รูปภาพ/ตัวอย่าง" active={step2Done} done={step3Done} />
        </div>
      </section>

      <div className="upload-layout-v205 upload-layout-v2052 upload-layout-v2061">
        <form className="panel upload-form-v205 upload-form-v2052 upload-form-v2061" onSubmit={handleSubmit}>
          <section className="upload-step-card-v2052 upload-step-card-v2061">
            <div className="upload-step-title-v2052">
              <span>1</span>
              <div>
                <strong>เลือกห้องและศิลปิน</strong>
                <small>ระบุว่าผลงานนี้เป็นของนักเรียนคนใด</small>
              </div>
            </div>

            <div className="upload-field-grid-v2052">
              <label>
                ระดับชั้น
                <select value={gradeId} onChange={(event) => handleGradeChange(event.target.value)}>
                  {grades.map((grade) => (
                    <option key={grade.id} value={grade.id}>{grade.label}</option>
                  ))}
                </select>
              </label>

              <label>
                ห้องเรียน
                <select value={classroomId} onChange={(event) => handleClassroomChange(event.target.value)}>
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>{room.label}</option>
                  ))}
                </select>
              </label>

              <label className="wide-field-v2052">
                ศิลปินนักเรียน
                <select
                  value={studentId}
                  onChange={(event) => setStudentId(event.target.value)}
                  disabled={currentUser?.role === "student"}
                >
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>{student.artistName} — {student.name}</option>
                  ))}
                </select>
              </label>
            </div>

            {currentUser?.role === "student" && (
              <div className="upload-student-lock-v2061">
                🔒 โหมดนักเรียน: ระบบล็อกชื่อผู้ส่งตามบัญชี Demo ปัจจุบัน
              </div>
            )}
          </section>

          <section className="upload-step-card-v2052 upload-step-card-v2061">
            <div className="upload-step-title-v2052">
              <span>2</span>
              <div>
                <strong>ข้อมูลผลงาน</strong>
                <small>ใส่ชื่อ เทคนิค และแนวคิดแบบสั้น ๆ</small>
              </div>
            </div>

            <label>
              ชื่อผลงาน
              <input
                value={title}
                maxLength={MAX_TITLE_LENGTH + 10}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="เช่น สีสันแห่งจินตนาการ"
              />
              <small className={titleCount > MAX_TITLE_LENGTH ? "field-count-v2061 danger" : "field-count-v2061"}>
                {titleCount}/{MAX_TITLE_LENGTH} ตัวอักษร
              </small>
            </label>

            <div className="upload-field-grid-v2052">
              <label>
                เทคนิค
                <select value={technique} onChange={(event) => setTechnique(event.target.value)}>
                  {techniqueOptions.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>

              <label>
                สัญลักษณ์สำรอง
                <select value={emoji} onChange={(event) => setEmoji(event.target.value)}>
                  {emojiOptions.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
            </div>

            <label>
              คำอธิบายสั้น ๆ
              <textarea
                value={description}
                maxLength={MAX_DESCRIPTION_LENGTH + 30}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="เล่าแนวคิดของผลงานแบบสั้น ๆ"
              />
              <small className={descriptionCount > MAX_DESCRIPTION_LENGTH ? "field-count-v2061 danger" : "field-count-v2061"}>
                {descriptionCount}/{MAX_DESCRIPTION_LENGTH} ตัวอักษร
              </small>
            </label>
          </section>

          <section className="upload-step-card-v2052 upload-step-card-v2061">
            <div className="upload-step-title-v2052">
              <span>3</span>
              <div>
                <strong>รูปภาพและตัวอย่าง</strong>
                <small>เลือกรูปภาพ หรือใช้สัญลักษณ์แทนผลงานใน Demo</small>
              </div>
            </div>

            <label className={`upload-file-drop-v2052 upload-file-drop-v2061 ${imageDataUrl ? "has-image" : ""}`}>
              <input type="file" accept="image/*" onChange={handleFileChange} />
              <span>{isCompressing ? "กำลังย่อรูป..." : imageDataUrl ? "เปลี่ยนรูปภาพ" : "เลือกรูปภาพผลงาน"}</span>
              <small>รองรับ JPG / PNG / WEBP · ต้นฉบับไม่เกิน 5 MB · ย่อด้านยาวไม่เกิน 1600 px</small>
            </label>

            {imageDataUrl && (
              <button type="button" className="clear-image-btn-v2061" onClick={clearSelectedImage}>
                ลบรูปนี้และใช้สัญลักษณ์สำรอง
              </button>
            )}

            {isCompressing && (
              <div className="upload-processing-v2061">
                <span />
                <strong>กำลังย่อรูปภาพ กรุณารอสักครู่</strong>
              </div>
            )}

            {compressionInfo && (
              <div className="compression-info-v20571 compression-info-v2061">
                <span>✅ ย่อรูปแล้ว</span>
                <small>
                  จาก {getSizeLabel(compressionInfo.originalSize)} เหลือประมาณ {getSizeLabel(compressionInfo.compressedSize)}
                  · ขนาดภาพ {compressionInfo.width}×{compressionInfo.height}px
                </small>
              </div>
            )}

            <div className="emoji-picker-v205 emoji-picker-v2052 emoji-picker-v2061" aria-label="เลือกสัญลักษณ์แทนผลงาน">
              {emojiOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={emoji === item ? "selected" : ""}
                  onClick={() => setEmoji(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </section>

          {error && <div className="form-error-v205 form-error-v2052 form-error-v2061">{error}</div>}
          {submitMessage && <div className="form-success-v2061">{submitMessage}</div>}

          <div className="upload-actions-v205 upload-actions-v2052 upload-actions-v2061">
            <button className="primary" type="submit" disabled={!canSubmit}>
              {isCompressing ? "กำลังเตรียมรูป..." : "บันทึกและขึ้น Gallery"}
            </button>
            <button type="button" className="ghost-btn light" onClick={() => onNavigate({ page: "classroom", classroomId })}>
              ไปดูห้องนี้
            </button>
          </div>
        </form>

        <aside className="panel upload-preview-v205 upload-preview-v2052 upload-preview-v2061">
          <span className="kicker">LIVE PREVIEW</span>
          <h2>ตัวอย่างก่อนส่ง</h2>

          <div className="preview-card-v205 preview-card-v2052 preview-card-v2061">
            <div className="preview-art-v205 preview-art-v2052 preview-art-v2061">
              {imageDataUrl ? <img src={imageDataUrl} alt="ตัวอย่างผลงาน" /> : <span>{emoji}</span>}
            </div>
            <div className="preview-info-v205 preview-info-v2052">
              <strong>{title || "ชื่อผลงานตัวอย่าง"}</strong>
              <small>{technique} · โดย {selectedStudent?.artistName ?? "ศิลปินนักเรียน"}</small>
              <p>{description || "คำอธิบายผลงานจะแสดงตรงนี้"}</p>
            </div>
          </div>

          <section className="upload-checklist-v2061">
            <h3>Checklist ก่อนบันทึก</h3>
            <ul>
              <ChecklistItem done={step1Done} text="เลือกห้องและศิลปินแล้ว" />
              <ChecklistItem done={Boolean(title.trim())} text="มีชื่อผลงาน" />
              <ChecklistItem done={titleCount <= MAX_TITLE_LENGTH} text="ชื่อไม่ยาวเกินไป" />
              <ChecklistItem done={descriptionCount <= MAX_DESCRIPTION_LENGTH} text="คำอธิบายอยู่ในขนาดเหมาะสม" />
              <ChecklistItem done={Boolean(imageDataUrl)} text="มีรูปภาพจริง หรือใช้สัญลักษณ์สำรองได้" />
            </ul>
          </section>

          <section className="upload-summary-v2052 upload-summary-v2061">
            <div className="upload-summary-avatar-v2053">
              <AvatarView avatar={selectedAvatar} alt={selectedStudent?.artistName ?? "Avatar"} />
              <div>
                <strong>{selectedStudent?.artistName ?? "ศิลปินนักเรียน"}</strong>
                <small>ผู้ส่งผลงาน</small>
              </div>
            </div>
            <h3>สรุปก่อนบันทึก</h3>
            <p><b>ห้อง:</b> {classroomId.toUpperCase()}</p>
            <p><b>ศิลปิน:</b> {selectedStudent?.artistName ?? "-"}</p>
            <p><b>เทคนิค:</b> {technique}</p>
            <p><b>รูปภาพ:</b> {imageDataUrl ? "มีรูปภาพแล้ว" : "ใช้สัญลักษณ์สำรอง"}</p>
            {compressionInfo && <p><b>หลังย่อ:</b> ประมาณ {getSizeLabel(compressionInfo.compressedSize)}</p>}
          </section>

          <section className="upload-rule-box-v205 upload-rule-box-v2052 upload-rule-box-v2061">
            <h3>ข้อควรรู้</h3>
            <p>เวอร์ชันนี้ยังบันทึกในเครื่องที่ใช้งานอยู่</p>
            <p>ก่อนออนไลน์จริง จะเพิ่ม Login / Database / Storage อีกครั้ง</p>
          </section>

          <section className="upload-avatar-box-v205 upload-avatar-box-v2052 upload-avatar-box-v2061">
            <h3>Avatar</h3>
            <div>
              {avatars.slice(0, 10).map((avatar, index) => (
                <span key={index}>{avatar}</span>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
