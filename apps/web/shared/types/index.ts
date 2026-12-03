export type TRequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface IGetHealthResponse {
  status: string;
  uptime: number;
  timestamp: string;
}
