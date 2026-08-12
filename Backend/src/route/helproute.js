import express from "express";
import {
  createHelp,
  getAllHelp,
  updateHelp,
  deleteHelp,
  getAllHelpById,
} from "../Controller/HelpControllers.js";

const router = express.Router();

// User + Admin xem
router.get("/", getAllHelp);
router.get("/:id", getAllHelpById);

// Chỉ Admin
router.post("/", createHelp);
router.put("/:id", updateHelp);
router.delete("/:id", deleteHelp);

export default router;