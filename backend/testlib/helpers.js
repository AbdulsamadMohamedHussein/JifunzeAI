/**
 * Test support: every test run gets its own throwaway SQLite database, so a
 * test can never touch the real learning data in `backend/data`.
 *
 * DATA_DIR must be set before `config/env` is loaded, which is why this file
 * sets it at the top before requiring any application module.
 *
 * The app is reached over a local socket instead of a TCP port: some Windows
 * machines run a proxy that intercepts 127.0.0.1, and a pipe keeps the tests
 * independent of that.
 */
const { once } = require("node:events");
const { mkdtempSync } = require("node:fs");
const http = require("node:http");
const os = require("node:os");
const path = require("node:path");

process.env.NODE_ENV = "test";
process.env.DATA_DIR = mkdtempSync(path.join(os.tmpdir(), "jifunzeai-test-"));

// Never let a test reach the real OpenAI API, even if this machine has a key in
// backend/.env. The online teacher is tested through its pure helpers instead.
process.env.OPENAI_API_KEY = "";

const { migrate } = require("../src/database/migrate");
const { seed } = require("../src/database/seed");
const { createApp } = require("../src/app");
const { closeDatabase } = require("../src/database/connection");

function prepareDatabase() {
  migrate();
  seed();
}

function socketName() {
  return process.platform === "win32"
    ? `\\\\.\\pipe\\jifunzeai-test-${process.pid}`
    : path.join(os.tmpdir(), `jifunzeai-test-${process.pid}.sock`);
}

async function startTestServer() {
  prepareDatabase();

  const socketPath = socketName();
  const server = createApp().listen(socketPath);
  await once(server, "listening");

  return {
    server,
    socketPath,
    async close() {
      server.close();
      await once(server, "close");
      closeDatabase();
    }
  };
}

/**
 * Calls the API over the test socket. `route` is written without the /api
 * prefix, for example "/health" or "/students/1/home".
 */
function call(socketPath, route, { method = "GET", body, token } = {}) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;

    const request = http.request(
      {
        socketPath,
        path: `/api${route}`,
        method,
        headers: {
          ...(payload ? { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) } : {}),
          ...(token ? { "x-parent-token": token } : {})
        }
      },
      (response) => {
        let raw = "";
        response.setEncoding("utf8");
        response.on("data", (chunk) => { raw += chunk; });
        response.on("end", () => {
          let parsed = null;
          try {
            parsed = raw ? JSON.parse(raw) : null;
          } catch {
            parsed = null;
          }
          resolve({ status: response.statusCode, body: parsed });
        });
      }
    );

    request.on("error", reject);
    if (payload) request.write(payload);
    request.end();
  });
}

module.exports = { prepareDatabase, startTestServer, call };
