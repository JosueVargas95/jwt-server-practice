import { registerUserSchema } from "../schemas/auth/register-user.schema.mjs";
import { formatError } from "zod";
import { AuthUseCase } from "../../use_cases/auth.use_case.mjs";

import type { Request, Response } from "express";
import { loginSchema } from "../schemas/auth/login.schema.mjs";

export class AuthController {
  private authUseCase: AuthUseCase;

  constructor(authUseCase: AuthUseCase) {
    this.authUseCase = authUseCase;
  }

  login = async (req: Request, res: Response) => {
    try {
      const body = req.body;
      const { success, data, error } = loginSchema.safeParse(body);
      if (!success) {
        return res.status(400).json(formatError(error));
      }

      const auth = await this.authUseCase.login(data);

      return res.status(200).send({
        data: auth,
        message: "Login successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message:
          error instanceof Error ? error.message : "Opps with error register",
      });
    }
  };

  logout = async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;

      await this.authUseCase.logout(refreshToken);

      return res.status(200).send({
        message: "Logout successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message:
          error instanceof Error ? error.message : "Opps with error register",
      });
    }
  };

  refrestToken = async (req: Request, res: Response) => {
    try {
      const { refreshToken } = req.body;

      await this.authUseCase.refreshToken(refreshToken);
      return res.status(200).send({
        message: "Logout successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message:
          error instanceof Error ? error.message : "Opps with error register",
      });
    }
  };

  register = async (req: Request, res: Response) => {
    try {
      const body = req.body;
      const { success, data, error } = registerUserSchema.safeParse(body);
      if (!success) {
        return res.status(400).json(formatError(error));
      }

      const user = await this.authUseCase.register(data);

      return res.status(200).send({
        data: user,
        message: "Registered User successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message:
          error instanceof Error ? error.message : "Opps with error register",
      });
    }
  };
}
