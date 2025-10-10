// src/routers/users.routes.js
import express from "express";
import * as usersCtrl from "../controllers/users.controller.js";

const router = express.Router();

router.post("/", usersCtrl.createUser);        // crear usuario
router.get("/", usersCtrl.getAllUsers);        // listar usuarios
router.get("/:id", usersCtrl.getUserById);     // ver usuario
router.put("/:id", usersCtrl.updateUser);      // actualizar usuario
router.delete("/:id", usersCtrl.deleteUser);   // eliminar usuario + recetas

// listar recetas de un usuario
router.get("/:id/recipes", usersCtrl.getRecipesByUser);

export default router;
