import express from "express";
import {
  getContatos,
  createContato,
  updateContato,
  deleteContato,
} from "../controllers/contatosController.js";

const router = express.Router();

router.get("/", getContatos);
router.post("/", createContato);
router.put("/:contatoId", updateContato);
router.delete("/:contatoId", deleteContato);

export default router;
