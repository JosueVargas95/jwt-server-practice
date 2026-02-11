import { IBaseEntity } from "./base.interface.mjs";

export interface IInvestmentEntity extends IBaseEntity {
  userId: string;
  opportunityId: string;
  amountCents: bigint;
  status: string;
}
