const env = require("../config/env");
const { queryOne } = require("../database/connection");

function getHealth(req, res) {
  let database = "connected";

  try {
    queryOne("SELECT 1 AS ok");
  } catch {
    database = "unavailable";
  }

  res.json({
    status: database === "connected" ? "ok" : "degraded",
    application: "JifunzeAI",
    version: env.version,
    environment: env.nodeEnv,
    database,
    uptimeSeconds: Math.round(process.uptime())
  });
}

module.exports = { getHealth };
