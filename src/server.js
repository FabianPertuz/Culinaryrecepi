// src/server.js
import express from "express";
import dotenv from "dotenv";
import { connect } from "./config/db.js";
import usersRouter from "./routers/users.routes.js";
import recipesRouter from "./routers/recipes.routes.js";
import ingredientsRouter from "./routers/ingredients.routes.js";


dotenv.config();
const PORT = process.env.PORT || 3000;

const app = express();
app.use(express.json());

// rutas
app.use("/api/users", usersRouter);
app.use("/api/recipes", recipesRouter);
app.use("/api/ingredients", ingredientsRouter);

// health
app.get("/api/health", (req, res) => res.json({ ok: true, now: new Date().toISOString() }));

// error handler (simple)
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Error interno del servidor" });
});

async function start() {
  try {
    await connect();
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  } catch (err) {
    console.error("Fallo iniciando:", err);
    process.exit(1);
  }
}

start();
