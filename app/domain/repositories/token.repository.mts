import { ITokenModel } from "../../infrastructure/orm/sequelize/interfaces/token.model.mjs";

export interface ITokenRepository {
  create: (
    userId: string,
    refreshToken: string,
    expiresAt?: number
  ) => Promise<void>;
  getByToken: (token: string) => Promise<ITokenModel>;
  deleteByToken: (token: string) => Promise<void>;
  deleteAllForUser: () => void;
}
