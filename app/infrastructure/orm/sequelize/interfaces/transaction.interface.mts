export interface ITransactionModel {
  id: string;
  walletId: string;
  userId: string;
  amount: bigint;
  balanceAfter: bigint;
  type: string;
  referenceEntity: string;
  referenceId: string;
}
