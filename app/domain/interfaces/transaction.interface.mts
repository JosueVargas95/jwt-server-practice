import { IBaseEntity } from "./base.interface.mjs";

export interface ITransactionEntity extends IBaseEntity {
  walletId: string;
  userId: string;
  amount: bigint;
  balanceAfter: bigint;
  type: string;
  referenceEntity: string;
  referenceId: string;
}
