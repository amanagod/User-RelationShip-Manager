import { Response } from 'express';
import { ApiResponse } from '../types/response';

export function sendResponse<T>(
  res: Response,
  {
    status = 200,
    data = null,
    message = '',
    success = true,
  }: Partial<ApiResponse<T>>
): Response {
  return res.status(status).json({
    status,
    data,
    message,
    success,
    errors: !success,
  });
}
