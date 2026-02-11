import { IUserEntity } from "../../domain/interfaces/user.interface.mjs";
import { IAuthRepository } from "../../domain/repositories/auth.repository.mjs";
import { AuthMapper } from "../orm/sequelize/mappers/auth.mapper.mjs";
import { UserModel } from "../orm/sequelize/models/user.model.mjs";

export class AuthRepository implements IAuthRepository {
  async register(data: IUserEntity) {
    try {
      const model = AuthMapper.toORM(data);
      const modelUser = await UserModel.create(model);
      const entity = AuthMapper.toDomain(modelUser);
      return entity;
    } catch (error) {
      return error;
    }
  }
}
