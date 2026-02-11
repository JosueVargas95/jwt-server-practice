import { IBaseEntity } from "../interfaces/base.interface.mjs";
import { IWalletEntity } from "../interfaces/wallet.interface.mjs";
import { BaseEntity } from "./base.entity.mjs";

export class WalletEntity extends BaseEntity implements IWalletEntity {
  userId: string;
  balance: bigint;
  currency: string;

  constructor({
    id,
    userId,
    balance,
    currency,
    createdAt,
    updatedAt,
  }: IWalletEntity & IBaseEntity) {
    super({ id, createdAt, updatedAt });
    this.userId = userId;
    this.balance = balance;
    this.currency = currency;
  }
}
