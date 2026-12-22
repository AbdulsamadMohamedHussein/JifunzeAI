const env = require("../config/env");

const GENERIC_MESSAGE = "Something went wrong. Please try again.";
const CHILD_SAFE_HINT = "Ask a parent or teacher if this keeps happening.";

/**
 * Single exit point for every error. Technical details are logged locally
 * and never returned to the renderer, so a child never sees a stack trace.
 */
function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      error: { message: "The request body is not valid JSON.", code: "INVALID_JSON" }
    });
  }

  const status = Number.isInteger(error.status) ? error.status : 500;
  const isServerError = status >= 500;

  if (isServerError) {
    console.error(`[api] ${req.method} ${req.originalUrl} failed:`, error);
  }

  res.status(status).json({
    error: {
      message: isServerError && env.isProduction ? GENERIC_MESSAGE : error.message || GENERIC_MESSAGE,
      code: error.code || (isServerError ? "INTERNAL_ERROR" : "REQUEST_ERROR"),
      hint: isServerError ? CHILD_SAFE_HINT : undefined
    }
  });
}

module.exports = errorHandler;
