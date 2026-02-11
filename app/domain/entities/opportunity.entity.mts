import { IBaseEntity } from "../interfaces/base.interface.mjs";
import { IOpportunityEntity } from "../interfaces/opportunity.interface.mjs";
import { BaseEntity } from "./base.entity.mjs";

export class OpportunityEntity
  extends BaseEntity
  implements IOpportunityEntity
{
  name: string;
  description: string;
  totalAmount: bigint;
  availableAmount: bigint;
  analysisText: string;
  status: string;

  constructor({
    id,
    name,
    description,
    totalAmount,
    availableAmount,
    analysisText,
    status,
    createdAt,
    updatedAt,
  }: IOpportunityEntity & IBaseEntity) {
    super({ id, createdAt, updatedAt });

    this.name = name;
    this.description = description;
    this.totalAmount = totalAmount;
    this.availableAmount = availableAmount;
    this.analysisText = analysisText;
    this.status = status;
  }
}
