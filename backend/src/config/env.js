const fs = require("node:fs");
const path = require("node:path");
const dotenv = require("dotenv");

const BACKEND_ROOT = path.join(__dirname, "..", "..");
const PROJECT_ROOT = path.join(BACKEND_ROOT, "..");

dotenv.config({ path: path.join(BACKEND_ROOT, ".env"), quiet: true });

const nodeEnv = process.env.NODE_ENV || "development";
const isProduction = nodeEnv === "production";

const dataDir = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(BACKEND_ROOT, "data");

fs.mkdirSync(dataDir, { recursive: true });

const allowedOrigins = (process.env.CORS_ORIGINS || "http://127.0.0.1:5173,http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// The optional online teacher. The key lives only in backend/.env, which git
// ignores, and is never sent to the browser.
const openaiApiKey = (process.env.OPENAI_API_KEY || "").trim();

module.exports = {
  nodeEnv,
  isProduction,
  host: process.env.HOST || "127.0.0.1",
  port: Number(process.env.PORT) || 5000,
  dataDir,
  databaseFile: path.join(dataDir, "jifunzeai.db"),
  allowedOrigins,
  openaiApiKey,
  openaiModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
  openaiBaseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  serveFrontend: process.env.SERVE_FRONTEND === "true" || isProduction,
  frontendDist: path.join(PROJECT_ROOT, "frontend", "dist"),
  version: require("../../package.json").version
};
