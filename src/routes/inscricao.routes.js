import { Router } from "express";
import * as inscricaoController from "../controllers/inscricao.controller.js";
import { autenticar } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/", autenticar, inscricaoController.criar);
router.get("/", autenticar, inscricaoController.listar);
router.put("/:id", autenticar, inscricaoController.atualizar);

export default router;