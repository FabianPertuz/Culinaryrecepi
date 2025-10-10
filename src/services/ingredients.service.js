import { getDB } from "../config/db.js";
import { ObjectId } from "mongodb";

const RECIPES = "recipes";
const INGREDIENTS = "ingredients";

export async function addIngredient(recipeId, payload) {
  const db = getDB();
  const recipe = await db.collection(RECIPES).findOne({ _id: new ObjectId(recipeId) });
  if (!recipe) throw new Error("Receta no encontrada");

  const doc = {
    recipeId: new ObjectId(recipeId),
    name: payload.name,
    createdAt: new Date()
  };

  const res = await db.collection(INGREDIENTS).insertOne(doc);
  return { _id: res.insertedId, ...doc };
}

export async function getIngredientsByRecipe(recipeId) {
  const db = getDB();
  return db.collection(INGREDIENTS)
    .find({ recipeId: new ObjectId(recipeId) })
    .toArray();
}

export async function deleteIngredient(recipeId, ingredientId) {
  const db = getDB();
  const res = await db.collection(INGREDIENTS).deleteOne({
    _id: new ObjectId(ingredientId),
    recipeId: new ObjectId(recipeId)
  });
  return res.deletedCount > 0;
}

export async function findRecipesByIngredient(name) {
  const db = getDB();
  const ingredients = await db.collection(INGREDIENTS)
    .find({ name: { $regex: name, $options: "i" } })
    .toArray();

  const recipeIds = ingredients.map(i => i.recipeId);
  if (recipeIds.length === 0) return [];

  return db.collection(RECIPES)
    .find({ _id: { $in: recipeIds } })
    .toArray();
}
