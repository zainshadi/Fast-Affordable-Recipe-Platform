const test = require("node:test");
const assert = require("node:assert");
const { toMinutes, sortByTime, filterByMaxTime } = require("../utils/recipeTime");

const recipes = [
    { name: "stew", time: "1 hour" },
    { name: "salad", time: "15 min" },
    { name: "toast", time: "5 minutes" },
    { name: "unknown", time: "soon" }
];
const names = (list) => list.map((recipe) => recipe.name);

test("recipe times are read in minutes", () => {
    assert.strictEqual(toMinutes("5 minutes"), 5);
    assert.strictEqual(toMinutes("1.5 hours"), 90);
    assert.strictEqual(toMinutes("soon"), null);
    assert.strictEqual(toMinutes(undefined), null);
});

test("unreadable times are sorted last", () => {
    assert.deepStrictEqual(names(sortByTime(recipes)), ["toast", "salad", "stew", "unknown"]);
});

test("only recipes within the limit are listed, quickest first", () => {
    assert.deepStrictEqual(names(filterByMaxTime(recipes, "20")), ["toast", "salad"]);
});

test("an empty or invalid limit shows all recipes", () => {
    for (const limit of ["", "abc", "0", "-5"]) {
        assert.strictEqual(filterByMaxTime(recipes, limit), recipes);
    }
});
