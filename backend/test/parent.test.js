const test = require("node:test");
const assert = require("node:assert/strict");

const { prepareDatabase } = require("../testlib/helpers");
const parentService = require("../src/services/parentService");
const studentService = require("../src/services/studentService");
const attemptService = require("../src/services/attemptService");
const { parseSettings } = require("../src/validators/parentValidator");
const { queryOne } = require("../src/database/connection");

test.before(() => {
  prepareDatabase();
});

test("a PIN must be four to six digits", () => {
  for (const pin of ["", "12", "1234567", "abcd", "12 34"]) {
    assert.throws(() => parentService.setPin(pin), /4 to 6 digits/);
  }
});

test("a PIN is stored as a salted scrypt hash, never in plain text", () => {
  parentService.setPin("2468");

  const row = queryOne("SELECT pin_hash AS hash FROM parents ORDER BY id LIMIT 1");

  assert.match(row.hash, /^scrypt\$[0-9a-f]{32}\$[0-9a-f]{128}$/);
  assert.ok(!row.hash.includes("2468"));
  assert.equal(parentService.getStatus().pinIsSet, true);
});

test("an existing PIN cannot be replaced without knowing it", () => {
  assert.throws(() => parentService.setPin("1111"), /already exists/);
  assert.throws(() => parentService.changePin("9999", "1111"), /current PIN is not correct/);
});

test("the correct PIN returns a session token that can be revoked", () => {
  const session = parentService.unlock("2468");

  assert.equal(session.token.length, 64);

  const parentId = parentService.requireSession(session.token);
  assert.ok(parentId > 0);

  parentService.revokeSession(session.token);
  assert.throws(() => parentService.requireSession(session.token), /PIN again/);
});

test("five wrong PINs lock the parent area for a minute", () => {
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    assert.throws(() => parentService.unlock("0000"), /not correct/);
  }

  // The fifth failure arms the lock, the next request is refused outright.
  assert.throws(() => parentService.unlock("0000"), /not correct/);
  assert.throws(() => parentService.unlock("2468"), /too many wrong PINs/i);

  const status = parentService.getStatus();
  assert.ok(status.lockedUntil, "status should report the lock");
});

test("changing the PIN clears the lockout", () => {
  parentService.changePin("2468", "9753");

  assert.equal(parentService.getStatus().lockedUntil, null);

  const session = parentService.unlock("9753");
  assert.equal(session.token.length, 64);
  assert.throws(() => parentService.unlock("2468"), /not correct/);
});

test("settings accept only sane values", () => {
  assert.deepEqual(parseSettings({}), {});
  assert.equal(parseSettings({ dailyLimitMinutes: 5 }).dailyLimitMinutes, 5);
  assert.equal(parseSettings({ aiChatEnabled: true }).aiChatEnabled, true);
  assert.equal(parseSettings({ difficultyMode: "age" }).difficultyMode, "age");

  for (const bad of [
    { dailyLimitMinutes: 4 },
    { dailyLimitMinutes: 241 },
    { dailyLimitMinutes: 12.5 },
    { aiChatEnabled: "yes" },
    { difficultyMode: "impossible" }
  ]) {
    assert.throws(() => parseSettings(bad), /./);
  }
});

test("settings are saved per learner and unknown learners are refused", () => {
  const student = studentService.createStudent({ name: "Practice Kid", age: 6 });

  const saved = parentService.updateSettings(student.id, { dailyLimitMinutes: 30, aiChatEnabled: true });

  assert.equal(saved.dailyLimitMinutes, 30);
  assert.equal(saved.aiChatEnabled, 1);

  assert.throws(() => parentService.updateSettings(9999, { dailyLimitMinutes: 30 }), /does not exist/);
});

test("a perfect area is not reported as needing practice", () => {
  const student = studentService.createStudent({ name: "Accuracy Kid", age: 7 });
  const attempt = (lessonId, isCorrect, activityKey) =>
    attemptService.recordAttempt({
      studentId: student.id,
      lessonId,
      activityType: "match",
      activityKey,
      isCorrect,
      durationMs: 800
    });

  // Pictures: two out of two correct, so nothing to practise there.
  attempt(8, true, "Cow");
  attempt(8, true, "Goat");
  // Reading: one out of two, so it belongs in "needs practice".
  attempt(1, true, "A - Apple");
  attempt(1, false, "B - Ball");

  const child = parentService.getOverview().students.find((entry) => entry.id === student.id);

  assert.ok(child, "the learner should appear in the overview");
  assert.equal(child.attempts.accuracy, 75);
  assert.ok(!child.needsPractice.some((area) => area.name === "Picture Learning"));
  assert.equal(child.needsPractice[0].name, "Reading Academy");
  assert.equal(child.needsPractice[0].accuracy, 50);

  for (const area of child.needsPractice) {
    assert.ok(area.accuracy < 90, `${area.name} is at ${area.accuracy}% but listed as needing practice`);
  }
});
