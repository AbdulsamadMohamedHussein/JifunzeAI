const HttpError = require("../utils/httpError");

function notFound(req, res, next) {
  next(HttpError.notFound(`No route matches ${req.method} ${req.originalUrl}.`, "ROUTE_NOT_FOUND"));
}

module.exports = notFound;
