const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

// The teacher script is plain data plus small helpers, so the backend test
// runner can import it directly from the frontend module folder.
let teacher;

test.before(async () => {
  teacher = await import(
    pathToFileURL(path.resolve(__dirname, "../../frontend/src/modules/teacher.js")).href
  );
});

test("there are four teacher topics with five questions each", () => {
  assert.equal(teacher.TEACHER_TOPICS.length, 4);

  for (const topic of teacher.TEACHER_TOPICS) {
    const steps = teacher.teacherScript(topic.id);
    assert.equal(steps.length, 5, `${topic.id} should have five steps`);
    assert.ok(topic.photo.startsWith("/images/"), `${topic.id} needs a photo`);
    assert.ok(topic.labelKey.startsWith("teacher.topic."), `${topic.id} needs a label key`);
  }
});

test("every question is complete in English and Kiswahili", () => {
  for (const topic of teacher.TEACHER_TOPICS) {
    for (const [index, step] of teacher.teacherScript(topic.id).entries()) {
      const where = `${topic.id} step ${index + 1}`;

      for (const language of ["en", "sw"]) {
        assert.ok(step.ask[language]?.trim(), `${where} is missing the ${language} question`);
        assert.ok(step.yes[language]?.trim(), `${where} is missing the ${language} praise`);
        assert.ok(step.no?.[language]?.trim(), `${where} is missing the ${language} correction`);
        assert.equal(step.choices.length, 2, `${where} should offer two choices`);

        for (const choice of step.choices) {
          assert.ok(choice[language]?.trim(), `${where} has a choice without ${language} text`);
        }
      }
    }
  }
});

test("each question has one right answer and two different choices", () => {
  for (const topic of teacher.TEACHER_TOPICS) {
    for (const step of teacher.teacherScript(topic.id)) {
      assert.equal(step.right, 0);
      assert.equal(teacher.isRight(step, 0), true);
      assert.equal(teacher.isRight(step, 1), false);
      assert.notEqual(step.choices[0].en, step.choices[1].en);
    }
  }
});

test("no topic asks the same question twice", () => {
  for (const topic of teacher.TEACHER_TOPICS) {
    const questions = teacher.teacherScript(topic.id).map((step) => step.ask.en);
    assert.equal(new Set(questions).size, questions.length, `${topic.id} repeats a question`);
  }
});

test("an unknown topic has no script instead of crashing", () => {
  assert.deepEqual(teacher.teacherScript("dinosaurs"), []);
});

test("lines fall back to English when a language is missing", () => {
  assert.equal(teacher.lineIn({ en: "Hello", sw: "Habari" }, "sw"), "Habari");
  assert.equal(teacher.lineIn({ en: "Hello", sw: "Habari" }, "fr"), "Hello");
  assert.equal(teacher.lineIn(undefined, "en"), "");
});

test("a child can finish a whole conversation", () => {
  for (const topic of teacher.TEACHER_TOPICS) {
    let correct = 0;

    for (const step of teacher.teacherScript(topic.id)) {
      if (teacher.isRight(step, step.right)) correct += 1;
      assert.ok(teacher.lineIn(step.yes, "en").length > 0);
    }

    assert.equal(correct, 5, `${topic.id} should be completable`);
  }
});
