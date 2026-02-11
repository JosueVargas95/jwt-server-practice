import { IBaseEntity } from "./base.interface.mjs";

export interface IWalletEntity extends IBaseEntity {
  userId: string;
  balance: bigint;
  currency: string;
}
