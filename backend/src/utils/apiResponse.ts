import { Response } from "express";

export function sendSuccess<T>(res: Response, statusCode: number, data: T, message?: string) {
  return res.status(statusCode).json({ success: true, data, message });
}
