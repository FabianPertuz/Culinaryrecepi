import { getDB } from "../config/db.js";
import { ObjectId } from "mongodb";

const USERS = "users";
const RECIPES = "recipes";

export async function createUser(payload) {
  const db = getDB();
  const now = new Date();
  const doc = {
    name: payload.name,
    email: payload.email,
    bio: payload.bio || "",
    createdAt: now
  };
  const res = await db.collection(USERS).insertOne(doc);
  return { _id: res.insertedId, ...doc };
}

export async function getAllUsers() {
  const db = getDB();
  return db.collection(USERS).find().toArray();
}

export async function getUserById(id) {
  const db = getDB();
  return db.collection(USERS).findOne({ _id: new ObjectId(id) });
}

export async function updateUser(id, payload) {
  const db = getDB();
  const update = { $set: { ...payload, updatedAt: new Date() } };
  const res = await db.collection(USERS).findOneAndUpdate(
    { _id: new ObjectId(id) },
    update,
    { returnDocument: "after" }
  );
  return res.value;
}

export async function deleteUser(id) {
  const db = getDB();
  const userId = new ObjectId(id);
  const resUser = await db.collection(USERS).deleteOne({ _id: userId });
  if (resUser.deletedCount === 0) return false;
  // Cascade delete recipes
  await db.collection(RECIPES).deleteMany({ userId: userId });
  return true;
}

export async function getRecipesByUser(id) {
  const db = getDB();
  const userId = new ObjectId(id);
  return db.collection(RECIPES).find({ userId }).toArray();
}
