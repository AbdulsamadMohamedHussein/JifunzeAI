const env = require("./config/env");
const { createApp } = require("./app");
const { migrate } = require("./database/migrate");
const { seed } = require("./database/seed");
const { closeDatabase } = require("./database/connection");

function start() {
  const appliedMigrations = migrate();
  seed();

  const app = createApp();
  const server = app.listen(env.port, env.host, () => {
    console.log(`JifunzeAI API ready on http://${env.host}:${env.port} (${env.nodeEnv})`);
    console.log(`Database: ${env.databaseFile}`);
    console.log(`Migrations applied: ${appliedMigrations.join(", ") || "none"}`);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Port ${env.port} is already in use. Close the other JifunzeAI process and try again.`);
    } else {
      console.error("The JifunzeAI API could not start:", error);
    }
    process.exit(1);
  });

  function shutdown(signal) {
    console.log(`\n${signal} received, shutting down JifunzeAI API.`);
    server.close(() => {
      closeDatabase();
      process.exit(0);
    });
  }

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));

  return server;
}

start();
