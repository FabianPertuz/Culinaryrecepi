import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "recetasdb";

const client = new MongoClient(MONGO_URI);

async function seed() {
  try {
    await client.connect();
    const db = client.db(DB_NAME);

    await db.collection("users").deleteMany({});
    await db.collection("recipes").deleteMany({});
    await db.collection("ingredients").deleteMany({});
    console.log("🧹 Colecciones limpiadas");

    const users = [
      {
        _id: new ObjectId(),
        name: "Carlos Villamizar",
        email: "carlos@gmail.com",
        bio: "Apasionado por la cocina costeña",
        createdAt: new Date(),
      },
      {
        _id: new ObjectId(),
        name: "Fabian Pertuz",
        email: "fabian@gmail.com",
        bio: "Chef amateur de postres",
        createdAt: new Date(),
      },
      {
        _id: new ObjectId(),
        name: "Valentina García",
        email: "vale@gmail.com",
        bio: "Amante del sushi y la comida asiática",
        createdAt: new Date(),
      },
    ];
    await db.collection("users").insertMany(users);
    console.log("👤 Usuarios insertados:", users.length);

    const recipes = [
      {
        userId: users[0]._id,
        title: "Arepas rellenas de queso",
        description: "Arepas doradas con queso costeño derretido",
        ingredients: [
          { id: uuidv4(), name: "Harina de maíz" },
          { id: uuidv4(), name: "Queso costeño" },
          { id: uuidv4(), name: "Sal" },
        ],
        createdAt: new Date(),
      },
      {
        userId: users[1]._id,
        title: "Brownies de chocolate",
        description: "Suaves, húmedos y llenos de cacao",
        ingredients: [
          { id: uuidv4(), name: "Chocolate" },
          { id: uuidv4(), name: "Azúcar" },
          { id: uuidv4(), name: "Harina" },
        ],
        createdAt: new Date(),
      },
      {
        userId: users[2]._id,
        title: "Sushi de salmón",
        description: "Rollos frescos de salmón con aguacate",
        ingredients: [
          { id: uuidv4(), name: "Salmón" },
          { id: uuidv4(), name: "Arroz" },
          { id: uuidv4(), name: "Aguacate" },
        ],
        createdAt: new Date(),
      },
    ];
    const recipeResult = await db.collection("recipes").insertMany(recipes);
    console.log("🍳 Recetas insertadas:", recipeResult.insertedCount);

    const ingredients = recipes.flatMap((recipe, index) =>
      recipe.ingredients.map((ing) => ({
        recipeId: Object.values(recipeResult.insertedIds)[index],
        name: ing.name,
        createdAt: new Date(),
      }))
    );

    await db.collection("ingredients").insertMany(ingredients);
    console.log("🧂 Ingredientes insertados:", ingredients.length);

    console.log("✅ Dataset cargado correctamente en la base de datos:", DB_NAME);
  } catch (err) {
    console.error("❌ Error al poblar datos:", err);
  } finally {
    await client.close();
  }
}

seed();
