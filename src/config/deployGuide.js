// v2.1.6 — GitHub + Vercel Step-by-Step Guide
// ใช้เป็นรายการขั้นตอน deploy เบื้องต้น ยังไม่เชื่อมฐานข้อมูลจริง

export const deployStepsV216 = [
  "test-local-npm-install",
  "test-local-npm-run-dev",
  "create-github-repository",
  "upload-project-to-github",
  "import-github-repo-to-vercel",
  "set-vercel-build-settings",
  "deploy",
  "test-live-url",
];

export const vercelBuildSettingsV216 = {
  frameworkPreset: "Vite",
  installCommand: "npm install",
  buildCommand: "npm run build",
  outputDirectory: "dist",
};

export const doNotUploadV216 = [
  "node_modules",
  "dist",
  ".env with secrets",
];
