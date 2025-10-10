import { getDB } from "../config/db.js";
import { ObjectId } from "mongodb";
import { v4 as uuidv4 } from "uuid";

const RECIPES = "recipes";
const USERS = "users";

export async function createRecipe(payload) {
  const db = getDB();
  // Validate user exists
  const user = await db.collection(USERS).findOne({ _id: new ObjectId(payload.userId) });
  if (!user) throw Object.assign(new Error("Usuario no encontrado"), { status: 404 });

  const doc = {
    userId: new ObjectId(payload.userId),
    title: payload.title,
    description: payload.description || "",
    ingredients: payload.ingredients?.map(i => ({ id: uuidv4(), name: i.name })) || [],
    createdAt: new Date()
  };
  const res = await db.collection(RECIPES).insertOne(doc);
  return { _id: res.insertedId, ...doc };
}

export async function getAllRecipes() {
  const db = getDB();
  return db.collection(RECIPES).find().toArray();
}

export async function getRecipeById(id) {
  const db = getDB();
  return db.collection(RECIPES).findOne({ _id: new ObjectId(id) });
}

export async function updateRecipe(id, payload) {
  const db = getDB();
  const updateObj = {};
  if (payload.title) updateObj["title"] = payload.title;
  if (payload.description) updateObj["description"] = payload.description;
  if (Object.keys(updateObj).length === 0) return await getRecipeById(id);
  const res = await db.collection(RECIPES).findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: { ...updateObj, updatedAt: new Date() } },
    { returnDocument: "after" }
  );
  return res.value;
}

export async function deleteRecipe(id) {
  const db = getDB();
  const res = await db.collection(RECIPES).deleteOne({ _id: new ObjectId(id) });
  return res.deletedCount > 0;
}

/* Ingredientes como subdocumentos (array) */
export async function addIngredient(recipeId, payload) {
  const db = getDB();
  const ingredient = { id: uuidv4(), name: payload.name };
  const res = await db.collection(RECIPES).findOneAndUpdate(
    { _id: new ObjectId(recipeId) },
    { $push: { ingredients: ingredient } },
    { returnDocument: "after" }
  );
  if (!res.value) throw Object.assign(new Error("Receta no encontrada"), { status: 404 });
  // Devuelve el ingrediente agregado
  return ingredient;
}

export async function getIngredients(recipeId) {
  const db = getDB();
  const recipe = await db.collection(RECIPES).findOne({ _id: new ObjectId(recipeId) }, { projection: { ingredients: 1 } });
  if (!recipe) throw Object.assign(new Error("Receta no encontrada"), { status: 404 });
  return recipe.ingredients || [];
}

export async function deleteIngredient(recipeId, ingredientId) {
  const db = getDB();
  const res = await db.collection(RECIPES).updateOne(
    { _id: new ObjectId(recipeId) },
    { $pull: { ingredients: { id: ingredientId } } }
  );
  return res.modifiedCount > 0;
}

/* Buscar recetas que contengan un ingrediente por nombre (case-insensitive, partial) */
export async function searchByIngredient(name) {
  const db = getDB();
  const regex = new RegExp(name, "i");
  return db.collection(RECIPES).find({ "ingredients.name": regex }).toArray();
}
