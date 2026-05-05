import { Request, Response, NextFunction, ErrorRequestHandler } from "express";

interface AppError {
  statusCode?: number;
  message?: string;
  name?: string;
  code?: number;
  errors?: Record<string, { message: string }>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const errorHandler: ErrorRequestHandler = (
  error: AppError,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void => {
  let statusCode: number = error.statusCode ?? res.statusCode ?? 500;
  if (statusCode < 400) statusCode = 500;
  let message: string = error.message || "Server error";

  if (error.name === "ValidationError" && error.errors) {
    statusCode = 400;
    message = Object.values(error.errors)
      .map((item) => item.message)
      .join(", ");
  }

  if (error.name === "CastError") {
    statusCode = 400;
    message = "Invalid record id";
  }

  if (error.code === 11000) {
    statusCode = 409;
    message = "Duplicate record already exists";
  }

  res.status(statusCode).json({ message });
};

export default errorHandler;
