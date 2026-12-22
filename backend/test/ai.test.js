const test = require("node:test");
const assert = require("node:assert/strict");

const { startTestServer, call } = require("../testlib/helpers");
const aiService = require("../src/services/aiService");
const studentService = require("../src/services/studentService");
const parentService = require("../src/services/parentService");

const LESSONS = [
  { id: 8, slug: "animals", title: "Animals Around Us", category: "pictures", categoryName: "Picture Learning" },
  { id: 1, slug: "alphabet", title: "My First Alphabet", category: "reading", categoryName: "Reading Academy" }
];

let server;

test.before(async () => {
  server = await startTestServer();
});

test.after(async () => {
  await server.close();
});

test("the catalogue only exposes what the teacher needs to choose", () => {
  assert.deepEqual(aiService.buildCatalogue(LESSONS), [
    { id: 8, title: "Animals Around Us", area: "Picture Learning" },
    { id: 1, title: "My First Alphabet", area: "Reading Academy" }
  ]);
});

test("the prompt forbids questions, personal details and links", () => {
  const messages = aiService.buildMessages({
    language: "sw",
    interest: "animals",
    catalogue: aiService.buildCatalogue(LESSONS)
  });

  const system = messages[0].content;

  assert.match(system, /Never ask the child a question/);
  assert.match(system, /Never request a name, age, school, photo/);
  assert.match(system, /No emojis/);
  assert.match(messages[1].content, /Kiswahili/);
  assert.ok(!system.includes("sk-"));
});

test("a suggestion naming a lesson we do not have is rejected", () => {
  const raw = { lessonId: 999, encouragement: "Let us read together." };

  assert.equal(aiService.resolveSuggestion(raw, LESSONS), null);
});

test("a suggestion that asks the child a question is rejected", () => {
  const raw = { lessonId: 8, encouragement: "What is your name?" };

  assert.equal(aiService.resolveSuggestion(raw, LESSONS), null);
});

test("a valid suggestion is trimmed to a lesson we own", () => {
  const raw = {
    lessonId: 8,
    encouragement: "The lion is waiting for you. **Let us look** at the animals together."
  };

  assert.deepEqual(aiService.resolveSuggestion(raw, LESSONS), {
    lessonId: 8,
    slug: "animals",
    title: "Animals Around Us",
    area: "Picture Learning",
    category: "pictures",
    encouragement: "The lion is waiting for you. Let us look at the animals together."
  });
});

test("links and very long text are cleaned out of the encouragement", () => {
  assert.equal(aiService.sanitise("Visit https://example.com now"), "Visit now");
  assert.equal(aiService.sanitise("x".repeat(400)).length, 220);
  assert.equal(aiService.sanitise(null), "");
});

test("the online teacher refuses until a parent switches it on", async () => {
  const learner = await call(server.socketPath, "/students", {
    method: "POST",
    body: { name: "AI Learner", age: 6 }
  });

  const refused = await call(server.socketPath, "/ai/suggest", {
    method: "POST",
    body: { studentId: learner.body.id, language: "en" }
  });

  assert.equal(refused.status, 403);
  assert.equal(refused.body.error.code, "AI_DISABLED");
});

test("switched on but with no key, the teacher reports it is not set up", async () => {
  const learner = studentService.createStudent({ name: "Key Learner", age: 6 });
  parentService.updateSettings(learner.id, { aiChatEnabled: true });

  const response = await call(server.socketPath, "/ai/suggest", {
    method: "POST",
    body: { studentId: learner.id, language: "sw" }
  });

  assert.equal(response.status, 503);
  assert.equal(response.body.error.code, "AI_NOT_CONFIGURED");
});

test("the home summary tells the child interface whether the teacher is on", async () => {
  const learner = studentService.createStudent({ name: "Home Learner", age: 5 });

  const before = await call(server.socketPath, `/students/${learner.id}/home`);
  assert.equal(before.body.ai.enabled, false);
  assert.equal(before.body.ai.configured, false);

  parentService.updateSettings(learner.id, { aiChatEnabled: true });

  const after = await call(server.socketPath, `/students/${learner.id}/home`);
  assert.equal(after.body.ai.enabled, true);
});

test("a learner that does not exist cannot ask the teacher", async () => {
  const response = await call(server.socketPath, "/ai/suggest", {
    method: "POST",
    body: { studentId: 9999, language: "en" }
  });

  assert.equal(response.status, 404);
});
