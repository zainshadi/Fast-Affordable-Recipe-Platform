const express = require("express");
const router = express.Router();

const recipeMongoController = require("../controllers/recipeMongoController");
const { requireLogin } = require("../middleware/authMiddleware");
const requireOwnerOrAdmin = require("../middleware/recipeOwnerMiddleware");
const Recipe = require("../models/Recipe");

const requireOwner = requireOwnerOrAdmin(Recipe);

router.get("/create-recipe", requireLogin, recipeMongoController.showCreateForm);
router.post("/create-recipe", requireLogin, recipeMongoController.createRecipe);

router.get("/edit-recipe/:id", requireOwner, recipeMongoController.showEditForm);
router.post("/edit-recipe/:id", requireOwner, recipeMongoController.updateRecipe);

router.get("/recipes-list", recipeMongoController.listRecipes);

// Delete Record (Task 19)
router.get("/delete-recipe/:id", requireOwner, recipeMongoController.showDeleteConfirm);
router.post("/delete-recipe/:id", requireOwner, recipeMongoController.deleteRecipe);
module.exports = router;
