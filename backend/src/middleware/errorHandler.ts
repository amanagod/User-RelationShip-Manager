import { Request, Response, NextFunction } from 'express';
import { env } from '../config/environment';

export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public data?: unknown
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function globalErrorHandler(
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const data = err instanceof AppError ? err.data : undefined;

  res.status(statusCode).json({
    success: false,
    errors: true,
    message: err.message || 'Internal Server Error',
    data: data ?? null,
    ...(env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}
