import { IBaseEntity } from "../interfaces/base.interface.mjs";
import { ITokenEntity } from "../interfaces/token.interface.mjs";
import { BaseEntity } from "./base.entity.mjs";

export class TokenEntity extends BaseEntity implements ITokenEntity {
  userId: string;
  token: string;
  expiresAt: number;

  constructor({
    id,
    userId,
    token,
    expiresAt,
    createdAt,
    updatedAt,
  }: ITokenEntity & IBaseEntity) {
    super({ id, createdAt, updatedAt });

    this.userId = userId;
    this.token = token;
    this.expiresAt = expiresAt;
  }

  isExpired() {
    return this.expiresAt < Date.now();
  }
}
