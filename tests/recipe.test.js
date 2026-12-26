const test = require("node:test");
const assert = require("node:assert");
const { showRecipe } = require("../controllers/recipeController");

test("unknown recipe id returns 404", () => {
    let status;
    const res = { status: (code) => { status = code; return { send: () => {} }; }, render: () => {} };
    showRecipe({ params: { id: "999999" } }, res);
    assert.strictEqual(status, 404);
});
