import React, { useState } from "react";
import { isSupabaseConfigured, supabaseEnvStatus, testSupabaseConnection } from "../lib/supabaseClient.js";

export default function SupabaseStatusPanel() {
  const [status, setStatus] = useState(null);
  const [isChecking, setIsChecking] = useState(false);

  async function handleCheck() {
    setIsChecking(true);
    const result = await testSupabaseConnection();
    setStatus(result);
    setIsChecking(false);
  }

  return (
    <section className="supabase-status-panel-v221">
      <div>
        <small>SUPABASE CONNECTION</small>
        <h2>ตรวจการเชื่อมต่อ Supabase</h2>
        <p>
          ส่วนนี้เป็นตัวทดสอบการเชื่อมฐานข้อมูลเบื้องต้น ยังไม่ย้ายข้อมูลหลักจาก Demo/localStorage
        </p>
      </div>

      <div className="supabase-env-grid-v221">
        <div className={supabaseEnvStatus.hasUrl ? "ok" : "missing"}>
          <strong>VITE_SUPABASE_URL</strong>
          <span>{supabaseEnvStatus.hasUrl ? "พบค่าแล้ว" : "ยังไม่พบค่า"}</span>
        </div>
        <div className={supabaseEnvStatus.hasAnonKey ? "ok" : "missing"}>
          <strong>VITE_SUPABASE_ANON_KEY</strong>
          <span>{supabaseEnvStatus.hasAnonKey ? "พบค่าแล้ว" : "ยังไม่พบค่า"}</span>
        </div>
        <div className="ok">
          <strong>VITE_APP_MODE</strong>
          <span>{supabaseEnvStatus.mode}</span>
        </div>
      </div>

      <button type="button" className="supabase-check-button-v221" onClick={handleCheck} disabled={isChecking || !isSupabaseConfigured}>
        {isChecking ? "กำลังตรวจ..." : "ทดสอบเชื่อมต่อ Supabase"}
      </button>

      {status && (
        <div className={`supabase-result-v221 ${status.ok ? "ok" : "bad"}`}>
          <strong>{status.ok ? "เชื่อมต่อสำเร็จ" : "ยังเชื่อมต่อไม่ได้"}</strong>
          <span>{status.message}</span>
        </div>
      )}

      {!isSupabaseConfigured && (
        <div className="supabase-result-v221 bad">
          <strong>ยังไม่พร้อมทดสอบ</strong>
          <span>ต้องมี Environment Variables ใน Vercel และ Redeploy ก่อน</span>
        </div>
      )}
    </section>
  );
}
