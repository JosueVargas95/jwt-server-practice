import { RegisterUserDTO } from "../../interface_adapters/schemas/auth/register-user.schema.mjs";
import { IUserEntity } from "../interfaces/user.interface.mjs";

export interface IAuthRepository {
  register: (data: RegisterUserDTO) => Promise<IUserEntity>;
}
