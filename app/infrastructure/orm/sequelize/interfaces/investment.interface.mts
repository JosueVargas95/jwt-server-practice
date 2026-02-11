export interface IInvestmentModel {
  id: string;
  userId: string;
  opportunityId: string;
  amountCents: bigint;
  status: string;
}
