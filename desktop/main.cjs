const { app, BrowserWindow, dialog, net, session, shell } = require("electron");
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const API_HOST = "127.0.0.1";
const API_PORT = Number(process.env.PORT) || 5000;
const DEV_SERVER_URL = "http://127.0.0.1:5173";
const HEALTH_URL = `http://${API_HOST}:${API_PORT}/api/health`;

// `app.isPackaged` is not reliable when Electron is started from a source
// checkout, so the shell uses `process.defaultApp` instead: it is true only
// when the app was launched as `electron <path>`.
const isDev = Boolean(process.defaultApp);

let mainWindow = null;
let backendProcess = null;

function backendEntryPoint() {
  if (isDev) {
    return path.join(__dirname, "..", "backend", "src", "server.js");
  }

  return path.join(process.resourcesPath, "app.asar.unpacked", "backend", "src", "server.js");
}

/**
 * The learning API runs as a separate local process so a crash in the backend
 * can never take the window down with it, and so the database connection is
 * owned by exactly one process.
 */
function startBackend() {
  if (backendProcess) return;

  backendProcess = spawn(process.execPath, [backendEntryPoint()], {
    env: {
      ...process.env,
      ELECTRON_RUN_AS_NODE: "1",
      NODE_ENV: "production",
      HOST: API_HOST,
      PORT: String(API_PORT),
      SERVE_FRONTEND: "true",
      DATA_DIR: path.join(app.getPath("userData"), "data")
    },
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true
  });

  backendProcess.stdout.on("data", (chunk) => console.log(`[backend] ${chunk}`.trim()));
  backendProcess.stderr.on("data", (chunk) => console.error(`[backend] ${chunk}`.trim()));
  backendProcess.on("exit", (code) => {
    console.log(`[backend] exited with code ${code}`);
    backendProcess = null;
  });
}

/**
 * Asks the local learning API whether it is ready. Electron's network stack is
 * used instead of `node:http` because it follows the session proxy settings we
 * pin to direct, so a proxy configured on the school computer never intercepts
 * traffic to 127.0.0.1.
 */
async function pingApi() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);

  try {
    const response = await net.fetch(HEALTH_URL, { signal: controller.signal });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function waitForApi(timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (await pingApi()) return true;
    await new Promise((resolve) => setTimeout(resolve, 350));
  }

  return false;
}

async function applyChildSafetyPolicies() {
  // The learning API lives on this machine, so no proxy may sit in between.
  await session.defaultSession.setProxy({ mode: "direct" });

  // Nothing in this application needs camera, microphone, notifications or
  // location access yet. Everything is denied until a parent enables a
  // feature through the parental settings screen.
  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
    callback(false);
  });

  session.defaultSession.setPermissionCheckHandler(() => false);

  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        "X-Content-Type-Options": ["nosniff"]
      }
    });
  });
}

function createWindow() {
  const iconPath = path.join(__dirname, "..", "assets", "jifunzeai.ico");
  const hasIcon = fs.existsSync(iconPath);

  mainWindow = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 1024,
    minHeight: 700,
    title: "JifunzeAI - Learning Adventure",
    ...(hasIcon ? { icon: iconPath } : {}),
    backgroundColor: "#F4F7FC",
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: isDev,
      spellcheck: false
    }
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow.show();
    console.log("[window] ready");
  });

  mainWindow.webContents.on("did-finish-load", () => {
    console.log(`[window] loaded ${mainWindow.webContents.getURL()}`);
  });

  mainWindow.webContents.on("did-fail-load", (event, code, description, url) => {
    console.error(`[window] could not load ${url}: ${description} (${code})`);
  });

  mainWindow.webContents.on("render-process-gone", (event, details) => {
    console.error(`[window] renderer stopped: ${details.reason}`);
  });

  // Keep children inside the app: no pop-ups, no external browsing. A link
  // the application offers on purpose (for example a map) opens in the
  // computer's default browser instead of the app window.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    const appOrigin = isDev ? DEV_SERVER_URL : `http://${API_HOST}:${API_PORT}`;

    if (/^https?:\/\//i.test(url) && !url.startsWith(appOrigin)) {
      shell.openExternal(url).catch(() => {});
    }

    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    const allowedOrigin = isDev ? DEV_SERVER_URL : `http://${API_HOST}:${API_PORT}`;
    if (!url.startsWith(allowedOrigin)) {
      event.preventDefault();
      shell.openExternal(url).catch(() => {});
    }
  });

  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  return mainWindow;
}

async function boot() {
  await applyChildSafetyPolicies();
  createWindow();
  console.log("[window] created");

  if (!isDev) startBackend();

  const apiReady = await waitForApi();
  const target = isDev ? DEV_SERVER_URL : `http://${API_HOST}:${API_PORT}`;
  console.log(`[app] learning server reachable: ${apiReady}`);

  if (!apiReady) {
    dialog.showErrorBox(
      "JifunzeAI cannot start",
      "The learning server did not start. Close any other JifunzeAI window and open the application again."
    );
    app.quit();
    return;
  }

  await mainWindow.loadURL(target);
}

const hasSingleInstanceLock = app.requestSingleInstanceLock();
console.log(`[app] starting in ${isDev ? "development" : "packaged"} mode, single instance lock: ${hasSingleInstanceLock}`);

if (!hasSingleInstanceLock) {
  console.log("[app] another JifunzeAI window is already open, closing this one.");
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.focus();
  });

  app.whenReady()
    .then(boot)
    .catch((error) => {
      console.error("[app] failed to start:", error);
      dialog.showErrorBox("JifunzeAI cannot start", String(error && error.message ? error.message : error));
      app.quit();
    });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) boot();
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
  });

  app.on("before-quit", () => {
    if (!backendProcess) return;
    backendProcess.kill();
    backendProcess = null;
  });
}
