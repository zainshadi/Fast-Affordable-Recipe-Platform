// Allows the request only for the recipe's owner or an admin.
// The model is passed in so the rule can be tested without a database.
const requireOwnerOrAdmin = (Recipe) => async (req, res, next) => {
    const user = req.session.user;

    if (!user) {
        return res.redirect("/login");
    }

    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).send("Recipe not found");
        }

        if (user.role !== "admin" && String(recipe.createdBy) !== String(user.id)) {
            return res.status(403).send("You can only change your own recipes");
        }

        next();
    } catch (error) {
        console.error("Ownership check error:", error);
        res.status(500).send("Something went wrong.");
    }
};

module.exports = requireOwnerOrAdmin;
