import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";
import * as profileService from "../services/profile.service";

export const getProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const profile = await profileService.getProfile(req.user.userId);
  sendSuccess(res, 200, profile);
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const profile = await profileService.updateProfile(req.user.userId, req.body);
  sendSuccess(res, 200, profile, "Profile updated");
});

export const changePassword = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  await profileService.changePassword(req.user.userId, req.body);
  sendSuccess(res, 200, null, "Password changed successfully");
});
