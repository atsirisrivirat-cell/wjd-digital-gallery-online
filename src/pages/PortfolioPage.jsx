import React, { useEffect, useMemo, useState } from "react";
import {
  getArtworksByStudent,
  getClassroomInfo,
  getStudentById,
  portfolioRules,
} from "../data/demoData.js";

const teacherNotePresets = [
  {
    id: "creative",
    label: "สร้างสรรค์",
    text: "นักเรียนมีความคิดสร้างสรรค์ กล้าทดลองวิธีการทางศิลปะ และสามารถถ่ายทอดความคิดผ่านผลงานได้อย่างน่าสนใจ",
  },
  {
    id: "practice",
    label: "พัฒนาการดี",
    text: "นักเรียนมีความตั้งใจ ฝึกฝนอย่างต่อเนื่อง และมีพัฒนาการด้านทักษะทัศนศิลป์ที่เห็นได้ชัดจากผลงาน",
  },
  {
    id: "presentation",
    label: "นำเสนอชัดเจน",
    text: "นักเรียนสามารถคัดเลือกผลงาน จัดลำดับ และนำเสนอแฟ้มสะสมผลงานได้เหมาะสมกับระดับชั้น",
  },
];

function getTeacherParagraphs(student, info, extraNote) {
  const paragraphs = [
    `ขอรับรองว่า ${student.name} นักเรียนระดับชั้น ${info.label} ได้จัดทำแฟ้มสะสมผลงานศิลปะฉบับนี้ด้วยความตั้งใจ และสามารถนำเสนอผลงานของตนเองได้อย่างเหมาะสม`,
    `ผลงานที่ปรากฏในแฟ้มสะสมผลงานสะท้อนให้เห็นถึงความคิดสร้างสรรค์ ความพยายามในการฝึกฝน และพัฒนาการด้านทักษะทางศิลปะอย่างต่อเนื่อง`,
    `จึงเห็นสมควรให้ใช้แฟ้มสะสมผลงานฉบับนี้เป็นหลักฐานประกอบการเรียนรู้และการนำเสนอผลงานศิลปะของนักเรียนได้`,
  ];

  if (extraNote?.trim()) {
    paragraphs.push(`ข้อสังเกตเพิ่มเติม: ${extraNote.trim()}`);
  }

  return paragraphs;
}

function getArtworkImage(artwork) {
  if (!artwork) return null;
  if (artwork.imageDataUrl) return <img src={artwork.imageDataUrl} alt={artwork.title} />;
  return <span>{artwork.emoji}</span>;
}

export default function PortfolioPage({ studentId, currentUser, localArtworks = [], onNavigate }) {
  const initialStudentId = studentId || currentUser?.studentId || "s1";
  const [selectedStudentId] = useState(initialStudentId);
  const [academicYear, setAcademicYear] = useState("2569");
  const [teacherName, setTeacherName] = useState("นายอัตสิริ ศรีวิราช");
  const [teacherPosition, setTeacherPosition] = useState("ครู วิทยฐานะครูชำนาญการพิเศษ");
  const [signatureText, setSignatureText] = useState("ลงชื่อ................................................");
  const [teacherNote, setTeacherNote] = useState("");
  const [selectedArtworkIds, setSelectedArtworkIds] = useState([]);
  const [coverStyle, setCoverStyle] = useState("official");

  const student = getStudentById(selectedStudentId);
  const info = getClassroomInfo(student.classroomId);

  const allArtworks = useMemo(() => {
    const uploaded = localArtworks.filter((artwork) => artwork.studentId === student.id);
    const demo = getArtworksByStudent(student.id);
    const combined = [...uploaded, ...demo];

    const unique = [];
    const seen = new Set();
    combined.forEach((artwork) => {
      if (!seen.has(artwork.id)) {
        seen.add(artwork.id);
        unique.push(artwork);
      }
    });

    return unique;
  }, [localArtworks, student.id]);

  useEffect(() => {
    setSelectedArtworkIds((current) => {
      const valid = current.filter((id) => allArtworks.some((artwork) => artwork.id === id));
      if (valid.length) return valid.slice(0, portfolioRules.maxArtworks);
      return allArtworks.slice(0, Math.min(5, portfolioRules.maxArtworks)).map((artwork) => artwork.id);
    });
  }, [allArtworks]);

  const selectedArtworks = selectedArtworkIds
    .map((id) => allArtworks.find((artwork) => artwork.id === id))
    .filter(Boolean)
    .slice(0, portfolioRules.maxArtworks);

  const placeholderCount = Math.max(0, portfolioRules.minArtworks - selectedArtworks.length);
  const teacherParagraphs = getTeacherParagraphs(student, info, teacherNote);
  const isTeacherMode = currentUser?.role === "teacher";

  const readyStatus = {
    enoughArtworks: selectedArtworks.length >= portfolioRules.minArtworks,
    notTooMany: selectedArtworks.length <= portfolioRules.maxArtworks,
    hasTeacher: teacherName.trim().length > 0,
    hasYear: academicYear.trim().length > 0,
  };

  const isReady = Object.values(readyStatus).every(Boolean);

  function handlePrint() {
    window.print();
  }

  function toggleArtwork(artworkId) {
    setSelectedArtworkIds((current) => {
      if (current.includes(artworkId)) {
        return current.filter((id) => id !== artworkId);
      }

      if (current.length >= portfolioRules.maxArtworks) {
        return current;
      }

      return [...current, artworkId];
    });
  }

  function moveArtwork(artworkId, direction) {
    setSelectedArtworkIds((current) => {
      const index = current.indexOf(artworkId);
      if (index === -1) return current;

      const next = [...current];
      const target = direction === "up" ? index - 1 : index + 1;
      if (target < 0 || target >= next.length) return current;

      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  function usePreset(preset) {
    setTeacherNote(preset.text);
  }

  return (
    <main className="page portfolio-page-v209 portfolio-page-v2018 portfolio-page-v2093 portfolio-page-v2094">
      <section className="portfolio-toolbar-v209 portfolio-toolbar-v2018 no-print">
        <div>
          <div className="breadcrumb-v202">
            <button onClick={() => onNavigate({ page: "home" })}>หน้าแรก</button>
            <span>›</span>
            <button onClick={() => onNavigate({ page: "artist", studentId: student.id })}>ห้องศิลปิน</button>
            <span>›</span>
            <strong>Portfolio PDF</strong>
          </div>

          <span className="kicker">PORTFOLIO PDF MAKER v2</span>
          <h1>สร้าง Portfolio PDF 2 หน้า</h1>
          <p>
            เลือกผลงานเองได้ {portfolioRules.minArtworks}–{portfolioRules.maxArtworks} รูป
            จัดลำดับผลงาน และพิมพ์/บันทึกเป็น PDF แบบ A4
          </p>
          <small className="portfolio-print-note-v2093">
            แนะนำตอนบันทึก PDF: เลือกขนาดกระดาษ A4, ปิด Header/Footer ของ Browser และเลือก Scale 100%
          </small>
        </div>

        <div className="portfolio-toolbar-actions-v2018">
          <div className={isReady ? "print-ready-v2018 ready" : "print-ready-v2018"}>
            {isReady ? "พร้อมพิมพ์" : "ยังไม่พร้อม"}
          </div>
          <button className="primary" onClick={handlePrint}>พิมพ์ / บันทึกเป็น PDF A4</button>
        </div>
      </section>

      {isTeacherMode && (
      <section className="portfolio-settings-v209 portfolio-settings-v2018 portfolio-teacher-only-v2090 no-print" aria-label="Teacher Portfolio Settings">
        <label>
          ปีการศึกษา
          <input value={academicYear} onChange={(event) => setAcademicYear(event.target.value)} />
        </label>
        <label>
          ชื่อครูผู้รับรอง
          <input value={teacherName} onChange={(event) => setTeacherName(event.target.value)} />
        </label>
        <label>
          ตำแหน่ง
          <input value={teacherPosition} onChange={(event) => setTeacherPosition(event.target.value)} />
        </label>
        <label>
          ลายเซ็น / ช่องลงชื่อ
          <input value={signatureText} onChange={(event) => setSignatureText(event.target.value)} />
        </label>
        <label>
          รูปแบบปก
          <select value={coverStyle} onChange={(event) => setCoverStyle(event.target.value)}>
            <option value="official">ทางการ</option>
            <option value="gallery">แกลเลอรี่</option>
            <option value="minimal">เรียบง่าย</option>
          </select>
        </label>
        <label className="wide-v209">
          ข้อความรับรองเพิ่มเติม
          <textarea value={teacherNote} onChange={(event) => setTeacherNote(event.target.value)} placeholder="เว้นว่างได้ หรือเลือกข้อความตัวอย่างด้านล่าง" />
        </label>

        <div className="portfolio-note-presets-v2018 wide-v209">
          {teacherNotePresets.map((preset) => (
            <button key={preset.id} type="button" onClick={() => usePreset(preset)}>
              {preset.label}
            </button>
          ))}
        </div>
      </section>
      )}

      <section className="portfolio-control-grid-v2018 no-print">
        <article className="panel portfolio-checklist-v2018">
          <span className="kicker">PRINT CHECKLIST</span>
          <h2>ตรวจความพร้อมก่อนพิมพ์</h2>
          <div>
            <article className={readyStatus.enoughArtworks ? "ok" : ""}>
              <span>{readyStatus.enoughArtworks ? "✅" : "⚠️"}</span>
              <strong>เลือกผลงานอย่างน้อย {portfolioRules.minArtworks} รูป</strong>
              <small>ตอนนี้เลือก {selectedArtworks.length} รูป</small>
            </article>
            <article className={readyStatus.notTooMany ? "ok" : ""}>
              <span>{readyStatus.notTooMany ? "✅" : "⚠️"}</span>
              <strong>ไม่เกิน {portfolioRules.maxArtworks} รูป</strong>
              <small>เพื่อให้หน้า 2 ไม่แน่นเกินไป</small>
            </article>
            <article className={readyStatus.hasTeacher ? "ok" : ""}>
              <span>{readyStatus.hasTeacher ? "✅" : "⚠️"}</span>
              <strong>มีชื่อครูผู้รับรอง</strong>
              <small>{teacherName || "ยังไม่กรอก"}</small>
            </article>
            <article className={readyStatus.hasYear ? "ok" : ""}>
              <span>{readyStatus.hasYear ? "✅" : "⚠️"}</span>
              <strong>มีปีการศึกษา</strong>
              <small>{academicYear || "ยังไม่กรอก"}</small>
            </article>
          </div>
        </article>

        <article className="panel selected-artworks-v2018">
          <div className="panel-title-row-v201">
            <div>
              <span className="kicker">SELECTED ARTWORKS</span>
              <h2>ผลงานที่เลือกเข้าหน้า PDF</h2>
            </div>
            <strong>{selectedArtworks.length}/{portfolioRules.maxArtworks}</strong>
          </div>

          {selectedArtworks.length ? (
            <div className="selected-art-list-v2018">
              {selectedArtworks.map((artwork, index) => (
                <article key={artwork.id}>
                  <span>{index + 1}</span>
                  <div>{getArtworkImage(artwork)}</div>
                  <strong>{artwork.title}</strong>
                  <small>{artwork.technique}</small>
                  <button onClick={() => moveArtwork(artwork.id, "up")}>↑</button>
                  <button onClick={() => moveArtwork(artwork.id, "down")}>↓</button>
                </article>
              ))}
            </div>
          ) : (
            <p className="small-note-v204">ยังไม่ได้เลือกผลงาน</p>
          )}
        </article>
      </section>

      <section className="panel artwork-picker-v2018 no-print">
        <div className="panel-title-row-v201">
          <div>
            <span className="kicker">ARTWORK PICKER</span>
            <h2>เลือกผลงาน 4–6 รูป</h2>
          </div>
          <button className="mini-btn-v201" onClick={() => setSelectedArtworkIds(allArtworks.slice(0, 5).map((artwork) => artwork.id))}>
            เลือก 5 รูปแรก
          </button>
        </div>

        <div className="portfolio-art-picker-grid-v2018">
          {allArtworks.map((artwork) => {
            const selected = selectedArtworkIds.includes(artwork.id);
            const disabled = !selected && selectedArtworkIds.length >= portfolioRules.maxArtworks;

            return (
              <button
                key={artwork.id}
                className={selected ? "selected" : ""}
                disabled={disabled}
                onClick={() => toggleArtwork(artwork.id)}
              >
                <div>{getArtworkImage(artwork)}</div>
                <strong>{artwork.title}</strong>
                <small>{artwork.technique}</small>
                <em>{selected ? "เลือกแล้ว" : disabled ? "ครบจำนวนแล้ว" : "คลิกเพื่อเลือก"}</em>
              </button>
            );
          })}
        </div>
      </section>

      <section className="portfolio-preview-v209 portfolio-preview-v2018">
        <article className={`a4-page-v209 cover-page-v209 cover-page-v2018 cover-style-${coverStyle}-v2018`}>
          <div className="school-line-v209 portfolio-school-line-v2090">WJD DIGITAL ART GALLERY</div>
          <div className="portfolio-badge-v209 portfolio-badge-v2090">PORTFOLIO</div>

          <div className="cover-center-v209 cover-center-v2018 cover-center-v2090">
            <h1>แฟ้มสะสมผลงานศิลปะ</h1>
            <div className="portfolio-title-divider-v2090"><span>✦</span></div>
            <p className="portfolio-student-name-v2090">{student.name}</p>
            <p className="portfolio-student-meta-v2090">{info.label} · ปีการศึกษา {academicYear}</p>
          </div>

          <div className="student-info-table-v2018 student-info-table-v2090">
            <div className="student-info-row-v2091"><strong>ชื่อ-นามสกุล</strong><span>{student.name}</span></div>
            <div className="student-info-row-v2091"><strong>ระดับชั้น</strong><span>{info.label}</span></div>
          </div>

          <div className="teacher-cert-v209 teacher-cert-v2018 teacher-cert-v2090">
            <h3>คำรับรองของครู</h3>
            <div className="teacher-cert-copy-v2091">
              {teacherParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="signature-box-v209 signature-box-v2090">
              <div className="signature-line-v2090">
                <span>ลงชื่อ</span>
                <img src="/assets/signatures/atsiri-signature.png" alt="ลายเซ็นครูผู้รับรอง" />
              </div>
              <strong>{teacherName}</strong>
              <small>{teacherPosition}</small>
            </div>
          </div>

          <footer>
            <span>เอกสารนี้สร้างจากระบบ WJD Digital Gallery</span>
            <span>Page 1/2</span>
          </footer>
        </article>

        <article className={`a4-page-v209 artworks-page-v209 artworks-page-v2018 artwork-count-${Math.min(Math.max(selectedArtworks.length, 4), 6)}-v2018`}>
          <header>
            <div>
              <span>ARTWORK COLLECTION</span>
              <h1>ผลงานศิลปะของนักเรียน</h1>
            </div>
            <strong>{student.name}</strong>
          </header>

          <div className="portfolio-art-grid-v209 portfolio-art-grid-v2018">
            {selectedArtworks.map((artwork, index) => (
              <figure key={artwork.id}>
                <div className="portfolio-art-image-v209 portfolio-art-image-v2018">
                  {getArtworkImage(artwork)}
                </div>
                <figcaption>
                  <b>{index + 1}. {artwork.title}</b>
                  <small>{artwork.technique}</small>
                  {artwork.description && <em>{artwork.description}</em>}
                </figcaption>
              </figure>
            ))}

            {Array.from({ length: placeholderCount }).map((_, index) => (
              <figure key={`placeholder-${index}`} className="placeholder-art-v209">
                <div className="portfolio-art-image-v209 portfolio-art-image-v2018"><span>🖼️</span></div>
                <figcaption>
                  <b>พื้นที่สำหรับผลงานเพิ่มเติม</b>
                  <small>แนะนำให้มีผลงานอย่างน้อย {portfolioRules.minArtworks} รูป</small>
                </figcaption>
              </figure>
            ))}
          </div>

          <footer>
            <span>จำนวนผลงานใน Portfolio: {selectedArtworks.length}/{portfolioRules.maxArtworks}</span>
            <span>WJD Digital Gallery · Page 2/2</span>
          </footer>
        </article>
      </section>
    </main>
  );
}
