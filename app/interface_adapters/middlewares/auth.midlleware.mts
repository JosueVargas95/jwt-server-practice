import { NextFunction, Request, Response } from "express";

export const authMiddleware = async (
  res: Request,
  res: Response,
  next: NextFunction
) => {
  next();
};
