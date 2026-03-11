export interface ApiResponse<T = unknown> {
  status: number;
  data: T | null;
  message: string;
  success: boolean;
  errors: boolean;
}
