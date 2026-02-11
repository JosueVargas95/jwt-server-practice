import { IBaseEntity } from "../interfaces/base.interface.mjs";
import { ITransactionEntity } from "../interfaces/transaction.interface.mjs";
import { BaseEntity } from "./base.entity.mjs";

export class TransactionEntity
  extends BaseEntity
  implements ITransactionEntity
{
  walletId: string;
  userId: string;
  amount: bigint;
  balanceAfter: bigint;
  type: string;
  referenceEntity: string;
  referenceId: string;

  constructor({
    id,
    walletId,
    userId,
    amount,
    balanceAfter,
    type,
    referenceEntity,
    referenceId,
    createdAt,
    updatedAt,
  }: ITransactionEntity & IBaseEntity) {
    super({ id, createdAt, updatedAt });

    this.walletId = walletId;
    this.userId = userId;
    this.amount = amount;
    this.balanceAfter = balanceAfter;
    this.type = type;
    this.referenceEntity = referenceEntity;
    this.referenceId = referenceId;
  }
}
