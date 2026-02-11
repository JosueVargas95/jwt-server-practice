export interface IIAJobModel {
  id: string;
  opportunityId: string;
  prompt: string;
  resultText: string;
  status: string;
  attempts: number;
  error: string;
}
