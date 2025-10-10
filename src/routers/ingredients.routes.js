import express from "express";
import * as ingredientsCtrl from "../controllers/ingredients.controller.js";

const router = express.Router();

// 🔍 buscar recetas que contengan un ingrediente específico
router.get("/search/:name", ingredientsCtrl.findRecipesByIngredient);

// 🧂 agregar ingrediente a una receta
router.post("/:recipeId", ingredientsCtrl.addIngredient);

// 🍳 ver todos los ingredientes de una receta
router.get("/:recipeId", ingredientsCtrl.getIngredientsByRecipe);

// ❌ eliminar un ingrediente de una receta
router.delete("/:recipeId/:ingredientId", ingredientsCtrl.deleteIngredient);

export default router;
