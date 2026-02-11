import { Role } from "../enums/roles.enum.mjs";
import { IBaseEntity } from "./base.interface.mjs";

export interface IUserEntity extends IBaseEntity {
  name: string;
  email: string;
  password: string;
  role: Role;
}
