const path = require("node:path");
const express = require("express");
const cors = require("cors");

const env = require("./config/env");
const apiRoutes = require("./routes");
const securityHeaders = require("./middleware/securityHeaders");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.use(securityHeaders);
  app.use(cors({
    origin: env.allowedOrigins,
    methods: ["GET", "POST", "PUT"],
    allowedHeaders: ["Content-Type", "x-parent-token"],
    maxAge: 600
  }));
  app.use(express.json({ limit: "64kb" }));

  app.use("/api", apiRoutes);

  if (env.serveFrontend) {
    const indexFile = path.join(env.frontendDist, "index.html");

    app.use(express.static(env.frontendDist, { index: false }));
    app.use((req, res, next) => {
      if (req.method !== "GET" || req.path.startsWith("/api")) return next();
      res.sendFile(indexFile);
    });
  }

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
