import { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { ApiError } from "../utils/ApiError";
import { ApiErrorResponse } from "../types";

// Centralized error handler. Every controller funnels errors here via
// asyncHandler / next(err), so response shape stays consistent across the API.
export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) {
  if (err instanceof ApiError) {
    const body: ApiErrorResponse = {
      success: false,
      message: err.message,
      errors: err.errors,
    };
    return res.status(err.statusCode).json(body);
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "A record with these details already exists",
      } satisfies ApiErrorResponse);
    }
    if (err.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Resource not found",
      } satisfies ApiErrorResponse);
    }
  }

  console.error("Unhandled error:", err);
  return res.status(500).json({
    success: false,
    message: "Something went wrong on our end. Please try again.",
  } satisfies ApiErrorResponse);
}

export function notFoundMiddleware(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  } satisfies ApiErrorResponse);
}
