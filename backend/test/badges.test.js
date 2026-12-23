const test = require("node:test");
const assert = require("node:assert/strict");

const { startTestServer, call } = require("../testlib/helpers");
const { BADGES, countStreak, evaluate } = require("../src/services/badgeService");

let server;

test.before(async () => {
  server = await startTestServer();
});

test.after(async () => {
  await server.close();
});

test("a brand new learner has earned nothing but sees every badge", () => {
  const result = evaluate({});

  assert.equal(result.badges.length, BADGES.length);
  assert.equal(result.earnedCount, 0);
  assert.equal(result.nextBadge.target > 0, true);
  assert.ok(result.badges.every((badge) => badge.earned === false));
});

test("a badge is earned the moment its target is reached, not before", () => {
  const almost = evaluate({ completed: 4 });
  const reached = evaluate({ completed: 5 });

  assert.equal(almost.badges.find((badge) => badge.code === "five_lessons").earned, false);
  assert.equal(reached.badges.find((badge) => badge.code === "five_lessons").earned, true);
});

test("badge values stop at the target so the interface never shows 7 of 5", () => {
  const result = evaluate({ completed: 12 });
  const badge = result.badges.find((entry) => entry.code === "five_lessons");

  assert.equal(badge.value, 5);
  assert.equal(badge.earned, true);
});

test("streaks count consecutive days and allow an unfinished today", () => {
  assert.equal(countStreak(["2026-12-23", "2026-12-22", "2026-12-21"], "2026-12-23"), 3);
  assert.equal(countStreak(["2026-12-22", "2026-12-21"], "2026-12-23"), 2);
  assert.equal(countStreak(["2026-12-20", "2026-12-19"], "2026-12-23"), 0);
  assert.equal(countStreak([], "2026-12-23"), 0);
});

test("a repeated day does not inflate the streak", () => {
  assert.equal(countStreak(["2026-12-23", "2026-12-23", "2026-12-22"], "2026-12-23"), 2);
});

test("the API returns the badge board for a real learner", async () => {
  const learner = await call(server.socketPath, "/students", {
    method: "POST",
    body: { name: "Badge Learner", age: 6 }
  });

  const response = await call(server.socketPath, `/students/${learner.body.id}/achievements`);

  assert.equal(response.status, 200);
  assert.equal(response.body.completed, 0);
  assert.equal(response.body.stars, 0);
  assert.equal(response.body.badges.length, BADGES.length);
  assert.ok(response.body.nextBadge);
});

test("an unknown learner has no badge board", async () => {
  const response = await call(server.socketPath, "/students/4242/achievements");

  assert.equal(response.status, 404);
});
