// v2.1.5 — Online Upload Test Prep
// ยังไม่เชื่อมออนไลน์จริง ใช้เป็นแผน flow สำหรับ Online Phase

export const onlineUploadFlowV215 = [
  "select-file",
  "validate-file",
  "compress-to-webp",
  "build-r2-storage-path",
  "upload-to-r2",
  "save-metadata-to-supabase",
  "refresh-gallery",
];

export const onlineUploadRequirementsV215 = {
  supabase: ["projectUrl", "anonKey", "artworksTable", "studentsTable", "classroomsTable", "rlsPolicies"],
  r2: ["accountId", "bucketName", "accessKeyId", "secretAccessKey", "publicBaseUrl", "corsPolicy"],
  vercel: ["environmentVariables", "deploymentUrl"],
};

export const safeFrontendEnvV215 = [
  "VITE_SUPABASE_URL",
  "VITE_SUPABASE_ANON_KEY",
  "VITE_APP_MODE",
];

export const secretBackendOnlyV215 = [
  "R2_SECRET_ACCESS_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
];
