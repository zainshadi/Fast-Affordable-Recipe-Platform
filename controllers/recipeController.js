const projectInfo = require("../models/recipeModel");

const showAbout = (req, res) => {
    res.render("about", projectInfo);
};

const showRecipe = (req, res) => {

    const recipeId = Number(req.params.id);

    const selectedRecipe = projectInfo.recipes.find(
        recipe => recipe.id === recipeId
    );

    if (!selectedRecipe) {
        return res.status(404).send("Recipe not found");
    }

    res.render("recipe", {
        recipe: selectedRecipe
    });
};

module.exports = {
    showAbout,
    showRecipe
};