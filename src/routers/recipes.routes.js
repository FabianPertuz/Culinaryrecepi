// src/routers/recipes.routes.js
import express from "express";
import * as recipesCtrl from "../controllers/recipes.controller.js";

const router = express.Router();

// CRUD recetas
router.post("/", recipesCtrl.createRecipe);
router.get("/", recipesCtrl.getAllRecipes);
router.get("/:id", recipesCtrl.getRecipeById);
router.put("/:id", recipesCtrl.updateRecipe);
router.delete("/:id", recipesCtrl.deleteRecipe);

// ingredientes dentro de receta
router.post("/:id/ingredients", recipesCtrl.addIngredient);
router.get("/:id/ingredients", recipesCtrl.getIngredients);
router.delete("/:id/ingredients/:ingredientId", recipesCtrl.deleteIngredient);

// búsqueda por ingrediente
router.get("/search/by-ingredient/:name", recipesCtrl.searchByIngredient);

export default router;
