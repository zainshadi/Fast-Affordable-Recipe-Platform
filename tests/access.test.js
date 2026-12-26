const test = require("node:test");
const assert = require("node:assert");
const requireOwnerOrAdmin = require("../middleware/recipeOwnerMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");
const { requireLogin } = require("../middleware/authMiddleware");

const run = async (middleware, user) => {
    const out = { next: false };
    const res = {
        redirect: (url) => { out.redirect = url; },
        status: (code) => { out.status = code; return { send: () => {} }; }
    };
    await middleware({ session: { user }, params: { id: "r1" } }, res, () => { out.next = true; });
    return out;
};

const owned = requireOwnerOrAdmin({ findById: async () => ({ createdBy: "u1" }) });

test("visitor is sent to login", async () => {
    assert.strictEqual((await run(owned)).redirect, "/login");
    assert.strictEqual((await run(requireLogin)).redirect, "/login");
    assert.strictEqual((await run(requireAdmin)).redirect, "/login");
});

test("another user gets 403", async () => {
    const out = await run(owned, { id: "u2", role: "user" });
    assert.strictEqual(out.status, 403);
    assert.strictEqual(out.next, false);
});

test("owner and admin are allowed", async () => {
    assert.ok((await run(owned, { id: "u1", role: "user" })).next);
    assert.ok((await run(owned, { id: "a1", role: "admin" })).next);
    assert.ok((await run(requireAdmin, { role: "admin" })).next);
    assert.ok((await run(requireLogin, { id: "u1" })).next);
});

test("non-admin cannot open admin pages", async () => {
    assert.strictEqual((await run(requireAdmin, { role: "user" })).redirect, "/dashboard");
});

test("missing recipe gives 404 and a database error gives 500", async () => {
    const user = { id: "u1" };
    const missing = requireOwnerOrAdmin({ findById: async () => null });
    const broken = requireOwnerOrAdmin({ findById: async () => { throw new Error("db"); } });
    assert.strictEqual((await run(missing, user)).status, 404);
    assert.strictEqual((await run(broken, user)).status, 500);
});
