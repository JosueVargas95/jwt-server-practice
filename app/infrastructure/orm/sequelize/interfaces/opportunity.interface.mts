export interface IOpportunityModel {
  id: string;
  name: string;
  description: string;
  totalAmount: bigint;
  availableAmount: bigint;
  analysisText: string;
  status: string;
}
