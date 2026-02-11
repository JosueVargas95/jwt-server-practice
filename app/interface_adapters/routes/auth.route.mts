import { AuthController } from "../controllers/auth.controller.mjs";
import { AuthUseCase } from "../../use_cases/auth.use_case.mjs";
import { AuthRepository } from "../../infrastructure/repositories/auth.repository.mjs";
import { UserRepository } from "../../infrastructure/repositories/user.repository.mjs";

import { Router } from "express";
import { TokenRepository } from "../../infrastructure/repositories/token.repository.mjs";

const router = Router();

const tokenRepository = new TokenRepository();
const authRepository = new AuthRepository();
const userRepository = new UserRepository();
const authUseCase = new AuthUseCase(
  authRepository,
  userRepository,
  tokenRepository
);
const authController = new AuthController(authUseCase);

router.post("/login", authController.login);
router.post("/logout", authController.logout);
router.post("/refresh-token", authController.logout);
router.post("/register", authController.register);

export default router;
