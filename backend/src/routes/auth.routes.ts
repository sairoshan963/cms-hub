import { Router } from "express";
import { loginController, changePasswordController } from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/login", loginController);
router.post("/change-password", authenticate, changePasswordController);

export default router;
