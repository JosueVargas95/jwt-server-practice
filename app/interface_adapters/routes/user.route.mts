import { UserController } from "../controllers/user.controller.mjs";
import { UserUseCase } from "../../use_cases/user.use_case.mjs";
import { UserRepository } from "../../infrastructure/repositories/user.repository.mjs";

import { Router } from "express";

const router = Router();

const userRepository = new UserRepository();
const userUseCase = new UserUseCase(userRepository);
const userController = new UserController(userUseCase);

router.post("/create", userController.create);
router.get("/get-all", userController.getAll);
router.get("/get-by-id/:id", userController.getById);
router.put("/update/:id", userController.update);
router.delete("/delete", userController.delete);

export default router;
