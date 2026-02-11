import { UserEntity } from "../../../../domain/entities/user.entity.mjs";
import { Role } from "../../../../domain/enums/roles.enum.mjs";
import { IUserEntity } from "../../../../domain/interfaces/user.interface.mjs";
import { IUserModel } from "../interfaces/user.interface.mjs";

export class UserMapper {
  /** Domain -> Sequelize */
  static toORM(entity: IUserEntity): IUserModel {
    return {
      id: entity.id,
      name: entity.name,
      email: entity.email,
      password: entity.password,
      role: entity.role,
    };
  }

  /** Sequelize -> Domain */
  static toDomain(model: IUserModel): IUserEntity {
    return new UserEntity({
      name: model.name,
      email: model.email,
      password: model.password,
      role: model.role as Role,
    });
  }
}
