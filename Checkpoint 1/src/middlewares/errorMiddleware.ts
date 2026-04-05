import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  statusCode: number;
  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class StockError extends AppError {
  constructor(message: string, statusCode: number) {
    super(message, statusCode);
  }
}

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  console.error(`[Error Log] Status: ${statusCode} - Message: ${message}`);

  res.status(statusCode).json({
    status: "error",
    message: message,
  });
};
