import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";
import * as dashboardService from "../services/dashboard.service";

export const getDashboard = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const dashboard = await dashboardService.getDashboard(req.user.userId);
  sendSuccess(res, 200, dashboard);
});
