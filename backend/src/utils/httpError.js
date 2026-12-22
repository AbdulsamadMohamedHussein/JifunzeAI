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
}

module.exports = HttpError;
