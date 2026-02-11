import authRouter from "./auth.route.mjs";
import userRouter from "./user.route.mjs";

import { Router } from "express";

const router = Router();

router.use("/auth", authRouter);
router.use("/users", userRouter);

export default router;
