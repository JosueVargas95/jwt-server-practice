import { Role, roles } from "../enums/roles.enum.mjs";
import { IBaseEntity } from "../interfaces/base.interface.mjs";
import { IUserEntity } from "../interfaces/user.interface.mjs";
import { BaseEntity } from "./base.entity.mjs";

export class UserEntity extends BaseEntity implements IUserEntity {
  name: string;
  email: string;
  password: string;
  role: Role;

  constructor({
    id,
    name,
    email,
    password,
    role = roles.USER,
    createdAt,
    updatedAt,
  }: IUserEntity & IBaseEntity) {
    super({ id, createdAt, updatedAt });

    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
  }
}
