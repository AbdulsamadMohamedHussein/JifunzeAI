class HttpError extends Error {
  constructor(status, message, code) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.code = code;
  }

  static badRequest(message, code = "VALIDATION_ERROR") {
    return new HttpError(400, message, code);
  }

  static notFound(message = "That item could not be found.", code = "NOT_FOUND") {
    return new HttpError(404, message, code);
  }

  static conflict(message, code = "CONFLICT") {
    return new HttpError(409, message, code);
  }

  static unauthorized(message = "Please sign in again.", code = "UNAUTHORIZED") {
    return new HttpError(401, message, code);
  }

  static locked(message = "Too many attempts. Please wait and try again.", code = "LOCKED") {
    return new HttpError(429, message, code);
  }

  static forbidden(message = "That is not allowed for this learner.", code = "FORBIDDEN") {
    return new HttpError(403, message, code);
  }

  static serviceUnavailable(message = "That helper is not available right now.", code = "UNAVAILABLE") {
    return new HttpError(503, message, code);
  }
}

module.exports = HttpError;
