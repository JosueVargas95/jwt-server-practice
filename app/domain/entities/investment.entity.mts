import { IBaseEntity } from "../interfaces/base.interface.mjs";
import { IInvestmentEntity } from "../interfaces/investment.interface.mjs";
import { BaseEntity } from "./base.entity.mjs";

export class InvestmentEntity extends BaseEntity implements IInvestmentEntity {
  userId: string;
  opportunityId: string;
  amountCents: bigint;
  status: string;

  constructor({
    id,
    userId,
    opportunityId,
    amountCents,
    status,
    createdAt,
    updatedAt,
  }: IInvestmentEntity & IBaseEntity) {
    super({ id, createdAt, updatedAt });

    this.userId = userId;
    this.opportunityId = opportunityId;
    this.amountCents = amountCents;
    this.status = status;
  }
}
