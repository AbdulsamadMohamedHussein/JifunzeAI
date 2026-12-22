const attemptService = require("../services/attemptService");
const { parseAttemptInput } = require("../validators/attemptValidator");

function recordAttempt(req, res) {
  const attempt = attemptService.recordAttempt(parseAttemptInput(req.body));
  res.status(201).json(attempt);
}

module.exports = { recordAttempt };
