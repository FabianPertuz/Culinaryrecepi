import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "recetas_db";

let client;
let db;

export async function connect() {
  if (db) return db;
  client = new MongoClient(MONGO_URI);
  await client.connect();
  db = client.db(DB_NAME);
  // Indexes
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
  await db.collection("recipes").createIndex({ title: 1 });
  await db.collection("recipes").createIndex({ "ingredients.name": 1 });
  return db;
}

export function getDB() {
  if (!db) throw new Error("DB no conectada. Llama a connect() primero.");
  return db;
}

export async function close() {
  if (client) await client.close();
  client = null;
  db = null;
}
