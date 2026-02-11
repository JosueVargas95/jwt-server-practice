import { IUserEntity } from "../domain/interfaces/user.interface.mjs";
import { IUserRepository } from "../domain/repositories/user.repository.mjs";
import { CreateUserDTO } from "../interface_adapters/schemas/users/create-user.schema.mjs";
import { UpdateUserDTO } from "../interface_adapters/schemas/users/update-user.schema.mjs";

export class UserUseCase {
  private readonly userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
  }

  async create(data: CreateUserDTO): Promise<IUserEntity> {
    try {
      const user = await this.userRepository.create(data);
      if (!user) {
        throw new Error();
      }

      return user;
    } catch (error) {
      return error;
    }
  }

  async getAll() {
    try {
      return await this.userRepository.getAll();
    } catch (error) {
      throw error;
    }
  }

  async getById(userId: string) {
    try {
      const user = await this.userRepository.getById(userId);
      if (!user) {
        throw new Error("Don't exist the user");
      }

      return user;
    } catch (error) {
      throw error;
    }
  }

  async update(userId: string, userData: UpdateUserDTO) {
    try {
      const user = await this.userRepository.getById(userId);
      if (!user) {
        throw new Error("User doesn't exist");
      }

      return this.userRepository.update(userId, userData);
    } catch (error) {
      throw error;
    }
  }

  async delete(userId: string) {
    try {
      const user = await this.userRepository.getById(userId);
      if (!user) {
        throw new Error("User doesn't exist");
      }

      return this.userRepository.delete(userId);
    } catch (error) {
      throw error;
    }
  }
}
