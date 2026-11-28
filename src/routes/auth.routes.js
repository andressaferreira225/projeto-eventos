import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";
import { autenticar } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/cadastro", authController.cadastro);
router.post("/login", authController.login);
router.get("/perfil", autenticar, authController.perfil);

export default router;