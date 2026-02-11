import { CreateUserDTO } from "../../interface_adapters/schemas/users/create-user.schema.mjs";
import { UpdateUserDTO } from "../../interface_adapters/schemas/users/update-user.schema.mjs";
import { IUserEntity } from "../interfaces/user.interface.mjs";
import { IBaseRepositories } from "./index.mjs";

export interface IUserRepository
  extends IBaseRepositories<IUserEntity, CreateUserDTO, UpdateUserDTO> {
  getByEmail: (email: string) => Promise<IUserEntity>;
}
