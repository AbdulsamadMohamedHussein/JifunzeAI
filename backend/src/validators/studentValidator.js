const { requireName, requireInteger } = require("../utils/validation");

function parseStudentInput(body = {}) {
  return {
    name: requireName(body.name, { field: "Name" }),
    age: requireInteger(body.age, { field: "Age", min: 4, max: 7 })
  };
}

module.exports = { parseStudentInput };
