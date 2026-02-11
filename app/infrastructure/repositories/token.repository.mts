import { ITokenRepository } from "../../domain/repositories/token.repository.mjs";
import { hashToken } from "../../utils/hash-token.util.mjs";
import { TokenModel } from "../orm/sequelize/models/token.model.mjs";

export class TokenRepository implements ITokenRepository {
  async create(
    userId: string,
    token: string,
    expiresAt: number = 1000 * 60 * 2 // minutos
  ) {
    try {
      const hashedToken = await hashToken(token);
      TokenModel.create({
        userId,
        token: hashedToken,
        expiresAt,
      });
    } catch (error) {
      return error;
    }
  }

  async getByToken(token: string) {
    const hashedToken = await hashToken(token);
    const tokens = await TokenModel.findOne({ where: { token: hashedToken } });
    return tokens;
  }

  async deleteByToken(token: string) {
    const hashedToken = await hashToken(token);
    await TokenModel.destroy({ where: { token: hashedToken } });
  }

  deleteAllForUser() {}
}
