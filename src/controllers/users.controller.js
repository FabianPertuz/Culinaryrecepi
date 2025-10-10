// src/controllers/users.controller.js
import * as usersService from "../services/users.services.js";

export async function createUser(req, res, next) {
  try {
    const user = await usersService.createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

export async function getAllUsers(req, res, next) {
  try {
    const users = await usersService.getAllUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
}

export async function getUserById(req, res, next) {
  try {
    const user = await usersService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(user);
  } catch (err) {
    next(err);
  }
}

export async function updateUser(req, res, next) {
  try {
    const updated = await usersService.updateUser(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

export async function deleteUser(req, res, next) {
  try {
    const deleted = await usersService.deleteUser(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Usuario no encontrado" });
    res.json({ message: "Usuario y recetas asociadas eliminadas" });
  } catch (err) {
    next(err);
  }
}

export async function getRecipesByUser(req, res, next) {
  try {
    const recipes = await usersService.getRecipesByUser(req.params.id);
    res.json(recipes);
  } catch (err) {
    next(err);
  }
}
