import * as ingredientsService from "../services/ingredients.services.js";

export async function addIngredient(req, res, next) {
  try {
    const { recipeId } = req.params;
    const ingredient = await ingredientsService.addIngredient(recipeId, req.body);
    res.status(201).json(ingredient);
  } catch (err) {
    next(err);
  }
}

export async function getIngredientsByRecipe(req, res, next) {
  try {
    const { recipeId } = req.params;
    const ingredients = await ingredientsService.getIngredientsByRecipe(recipeId);
    res.json(ingredients);
  } catch (err) {
    next(err);
  }
}

export async function deleteIngredient(req, res, next) {
  try {
    const { recipeId, ingredientId } = req.params;
    const deleted = await ingredientsService.deleteIngredient(recipeId, ingredientId);
    if (!deleted) return res.status(404).json({ error: "Ingrediente no encontrado" });
    res.json({ message: "Ingrediente eliminado correctamente" });
  } catch (err) {
    next(err);
  }
}

export async function findRecipesByIngredient(req, res, next) {
  try {
    const { name } = req.params;
    const recipes = await ingredientsService.findRecipesByIngredient(name);
    res.json(recipes);
  } catch (err) {
    next(err);
  }
}
