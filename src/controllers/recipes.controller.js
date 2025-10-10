import * as recipesService from "../services/recipes.services.js";

export async function createRecipe(req, res, next) {
  try {
    const recipe = await recipesService.createRecipe(req.body);
    res.status(201).json(recipe);
  } catch (err) {
    next(err);
  }
}


export async function getAllRecipes(req, res, next) {
  try {
    const recipes = await recipesService.getAllRecipes();
    res.json(recipes);
  } catch (err) {
    next(err);
  }
}

export async function getRecipeById(req, res, next) {
  try {
    const recipe = await recipesService.getRecipeById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Receta no encontrada" });
    res.json(recipe);
  } catch (err) {
    next(err);
  }
}

export async function updateRecipe(req, res, next) {
  try {
    const updated = await recipesService.updateRecipe(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Receta no encontrada" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteRecipe(req, res, next) {
  try {
    const deleted = await recipesService.deleteRecipe(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Receta no encontrada" });
    res.json({ message: "Receta eliminada" });
  } catch (err) {
    next(err);
  }
}

export async function addIngredient(req, res, next) {
  try {
    const ingredient = await recipesService.addIngredient(req.params.id, req.body);
    res.status(201).json(ingredient);
  } catch (err) {
    next(err);
  }
}

export async function getIngredients(req, res, next) {
  try {
    const ingredients = await recipesService.getIngredients(req.params.id);
    res.json(ingredients);
  } catch (err) {
    next(err);
  }
}

export async function deleteIngredient(req, res, next) {
  try {
    const result = await recipesService.deleteIngredient(req.params.id, req.params.ingredientId);
    if (!result) return res.status(404).json({ error: "Ingrediente o receta no encontrada" });
    res.json({ message: "Ingrediente eliminado" });
  } catch (err) {
    next(err);
  }
}

export async function searchByIngredient(req, res, next) {
  try {
    const recipes = await recipesService.searchByIngredient(req.params.name);
    res.json(recipes);
  } catch (err) {
    next(err);
  }
}
