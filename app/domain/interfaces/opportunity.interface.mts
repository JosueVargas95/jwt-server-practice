export interface IOpportunityEntity {
  name: string;
  description: string;
  totalAmount: bigint;
  availableAmount: bigint;
  analysisText: string;
  status: string;
}
