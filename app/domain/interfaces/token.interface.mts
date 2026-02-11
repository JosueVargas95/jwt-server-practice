import { IBaseEntity } from "./base.interface.mjs";

export interface ITokenEntity extends IBaseEntity {
  userId: string;
  token: string;
  expiresAt: number;
}
