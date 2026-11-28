import { Router } from "express";
import * as eventoController from "../controllers/evento.controller.js";
import { autenticar } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", eventoController.listar);
router.get("/:id", eventoController.detalhar);
router.post("/", autenticar, eventoController.criar);
router.put("/:id", autenticar, eventoController.atualizar);
router.delete("/:id", autenticar, eventoController.remover);

export default router;