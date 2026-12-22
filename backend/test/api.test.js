const test = require("node:test");
const assert = require("node:assert/strict");

const { startTestServer, call } = require("../testlib/helpers");
const { execute } = require("../src/database/connection");

let server;

test.before(async () => {
  server = await startTestServer();
});

test.after(async () => {
  await server.close();
});

test("health reports a connected database", async () => {
  const { status, body } = await call(server.socketPath, "/health");

  assert.equal(status, 200);
  assert.equal(body.application, "JifunzeAI");
  assert.equal(body.database, "connected");
});

test("all nine learning areas are seeded with lessons", async () => {
  const { status, body } = await call(server.socketPath, "/categories");

  assert.equal(status, 200);
  assert.equal(body.length, 9);
  assert.ok(body.every((category) => category.lessonCount > 0));
});

test("lessons can be filtered by learning area", async () => {
  const { status, body } = await call(server.socketPath, "/lessons?category=pictures");

  assert.equal(status, 200);
  assert.ok(body.some((lesson) => lesson.slug === "animals"));
  assert.ok(body.every((lesson) => lesson.slug !== "alphabet"));
});

test("Kiswahili lesson content is served from the database", async () => {
  const { status, body } = await call(server.socketPath, "/lessons/8/content?lang=sw");

  assert.equal(status, 200);
  assert.equal(body.language, "sw");
  assert.equal(body.fallback, false);
  assert.equal(body.content.groups[0].title, "Wanyama wa nyumbani");
  assert.equal(body.content.groups[0].items[0][0], "Ng'ombe");
});

test("a lesson without a translation falls back to English and says so", async () => {
  // Simulate a lesson that has not been translated yet.
  execute("DELETE FROM lesson_content WHERE lesson_id = 1 AND language_code = 'sw'");

  const { status, body } = await call(server.socketPath, "/lessons/1/content?lang=sw");

  assert.equal(status, 200);
  assert.equal(body.language, "en");
  assert.equal(body.fallback, true);
  assert.equal(body.content[0][0], "A - Apple");
});

test("an unknown language is served in English", async () => {
  const { status, body } = await call(server.socketPath, "/lessons/8/content?lang=fr");

  assert.equal(status, 200);
  assert.equal(body.language, "en");
  assert.equal(body.content.groups[0].title, "Domestic animals");
});

test("a learner can be created and receives a home summary", async () => {
  const created = await call(server.socketPath, "/students", {
    method: "POST",
    body: { name: "Test Learner", age: 6 }
  });

  assert.equal(created.status, 201);
  assert.ok(created.body.id > 0);

  const home = await call(server.socketPath, `/students/${created.body.id}/home`);

  assert.equal(home.status, 200);
  assert.equal(home.body.student.name, "Test Learner");
  assert.ok(home.body.level.level >= 1);
  assert.equal(home.body.today.lessons, 0);
});

test("a child too young for the app is rejected", async () => {
  const { status, body } = await call(server.socketPath, "/students", {
    method: "POST",
    body: { name: "Baby", age: 2 }
  });

  assert.equal(status, 400);
  assert.equal(body.error.code, "VALIDATION_ERROR");
});

test("an answered question can be recorded", async () => {
  const learner = await call(server.socketPath, "/students", {
    method: "POST",
    body: { name: "Attempt Learner", age: 5 }
  });

  const attempt = await call(server.socketPath, "/attempts", {
    method: "POST",
    body: {
      studentId: learner.body.id,
      lessonId: 8,
      activityType: "match",
      activityKey: "Cow-Goat",
      isCorrect: true,
      durationMs: 1200
    }
  });

  assert.equal(attempt.status, 201);
  assert.equal(attempt.body.recorded, true);
  assert.equal(attempt.body.lessonTotals.correct, 1);
});

test("the parent area is protected until a PIN is entered", async () => {
  const anonymous = await call(server.socketPath, "/parents/overview");
  assert.equal(anonymous.status, 401);

  const status = await call(server.socketPath, "/parents/status");
  assert.equal(status.status, 200);
  assert.equal(status.body.pinIsSet, false);

  const created = await call(server.socketPath, "/parents/pin", {
    method: "POST",
    body: { pin: "2468" }
  });
  assert.equal(created.status, 201);

  const again = await call(server.socketPath, "/parents/pin", {
    method: "POST",
    body: { pin: "1357" }
  });
  assert.equal(again.status, 409);
  assert.equal(again.body.error.code, "PIN_ALREADY_SET");

  const wrong = await call(server.socketPath, "/parents/unlock", {
    method: "POST",
    body: { pin: "0000" }
  });
  assert.equal(wrong.status, 400);

  const unlocked = await call(server.socketPath, "/parents/unlock", {
    method: "POST",
    body: { pin: "2468" }
  });
  assert.equal(unlocked.status, 200);
  assert.equal(unlocked.body.token.length, 64);

  const overview = await call(server.socketPath, "/parents/overview", { token: unlocked.body.token });
  assert.equal(overview.status, 200);
  assert.ok(overview.body.students.length >= 1);
  assert.ok("settings" in overview.body.students[0]);
});

test("parent settings are validated and saved", async () => {
  const unlocked = await call(server.socketPath, "/parents/unlock", {
    method: "POST",
    body: { pin: "2468" }
  });

  const overview = await call(server.socketPath, "/parents/overview", { token: unlocked.body.token });
  const studentId = overview.body.students[0].id;

  const tooLow = await call(server.socketPath, `/parents/settings/${studentId}`, {
    method: "PUT",
    token: unlocked.body.token,
    body: { dailyLimitMinutes: 3 }
  });
  assert.equal(tooLow.status, 400);

  const saved = await call(server.socketPath, `/parents/settings/${studentId}`, {
    method: "PUT",
    token: unlocked.body.token,
    body: { dailyLimitMinutes: 30, aiChatEnabled: true }
  });
  assert.equal(saved.status, 200);
  assert.equal(saved.body.dailyLimitMinutes, 30);
  assert.equal(saved.body.aiChatEnabled, 1);

  const locked = await call(server.socketPath, "/parents/lock", {
    method: "POST",
    token: unlocked.body.token
  });
  assert.equal(locked.status, 200);

  const afterLock = await call(server.socketPath, "/parents/overview", { token: unlocked.body.token });
  assert.equal(afterLock.status, 401);
});
