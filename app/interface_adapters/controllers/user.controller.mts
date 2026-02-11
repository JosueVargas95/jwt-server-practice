import { formatError } from "zod";

import type { Request, Response } from "express";
import { createUserSchema } from "../schemas/users/create-user.schema.mjs";
import { UserUseCase } from "../../use_cases/user.use_case.mjs";
import { getUserSchema } from "../schemas/users/get-by-id.schema.mjs";
import { updateUserSchema } from "../schemas/users/update-user.schema.mjs";

export class UserController {
  private readonly userUseCase: UserUseCase;

  constructor(userUseCase: UserUseCase) {
    this.userUseCase = userUseCase;
  }

  create = async (req: Request, res: Response) => {
    try {
      const body = req.body;
      const { success, data, error } = createUserSchema.safeParse(body);
      if (!success) {
        return res.status(400).json(formatError(error));
      }

      const user = await this.userUseCase.create(data);

      return res.status(200).send({
        data: user,
        message: "User created successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message: error instanceof Error ? error.message : "Oopps create!",
      });
    }
  };

  getAll = async (_: Request, res: Response) => {
    try {
      const users = await this.userUseCase.getAll();

      return res.status(200).send({
        data: users,
        message: "Users catched successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message: error instanceof Error ? error.message : "Oops getAll!",
      });
    }
  };

  getById = async (req: Request, res: Response) => {
    try {
      const params = req.params;
      const { success, data, error } = getUserSchema.safeParse(params);
      if (!success) {
        return res.status(400).json(formatError(error));
      }

      const user = await this.userUseCase.getById(data.id);

      return res.status(200).send({
        data: user,
        message: "User catched successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message: error instanceof Error ? error.message : "Oops getById!",
      });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const params = req.params;
      const resultParams = getUserSchema.safeParse(params);
      if (!resultParams.success) {
        return res.status(400).json(formatError(resultParams.error));
      }

      const body = req.body;
      const resultBody = updateUserSchema.safeParse(body);
      if (!resultBody.success) {
        return res.status(400).json(formatError(resultBody.error));
      }

      const user = await this.userUseCase.update(
        resultParams.data.id,
        resultBody.data
      );

      return res.status(200).send({
        data: user,
        message: "User updated successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message: error instanceof Error ? error.message : "Oops update!",
      });
    }
  };

  delete = async (req: Request, res: Response) => {
    try {
      return res.status(200).send({
        data: undefined,
        message: "User deleted successfully!",
      });
    } catch (error) {
      return res.status(500).send({
        message: error instanceof Error ? error.message : "Oops delete!",
      });
    }
  };
}
