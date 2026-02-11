import { IUserEntity } from "../../domain/interfaces/user.interface.mjs";
import { IBaseRepositories } from "../../domain/repositories/index.mjs";
import { CreateUserDTO } from "../../interface_adapters/schemas/users/create-user.schema.mjs";
import { UpdateUserDTO } from "../../interface_adapters/schemas/users/update-user.schema.mjs";
import { IUserModel } from "../orm/sequelize/interfaces/user.interface.mjs";
import { UserMapper } from "../orm/sequelize/mappers/user.mapper.mjs";
import { UserModel } from "../orm/sequelize/models/user.model.mjs";

export class UserRepository
  implements IBaseRepositories<IUserEntity, CreateUserDTO, UpdateUserDTO>
{
  async create(data: IUserEntity): Promise<IUserEntity> {
    try {
      const model = UserMapper.toORM(data);
      const modelUser = await UserModel.create(model);
      return UserMapper.toDomain(modelUser);
    } catch (error) {
      return error;
    }
  }

  async getAll() {
    try {
      const users = await UserModel.findAll();
      return users.map((user: IUserModel) => {
        return {
          id: user.id,
          name: user.name,
          email: user.email,
        };
      });
    } catch (error) {
      return error;
    }
  }

  async getById(id: string): Promise<IUserEntity> {
    try {
      const user = await UserModel.findByPk(id);
      return UserMapper.toDomain(user);
    } catch (error) {
      return error;
    }
  }

  async getByEmail(email: string): Promise<IUserEntity> {
    try {
      const user = await UserModel.findOne({ where: { email } });
      return UserMapper.toDomain(user);
    } catch (error) {
      return error;
    }
  }

  async update(id: string, data: UpdateUserDTO): Promise<IUserEntity> {
    try {
      const model = UserMapper.toORM(data);
      return;
    } catch (error) {
      return error;
    }
  }

  async delete(id: string): Promise<IUserEntity> {
    try {
      console.info("delete repo");
      return;
    } catch (error) {
      return error;
    }
  }
}
