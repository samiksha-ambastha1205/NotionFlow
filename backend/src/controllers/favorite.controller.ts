import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";
import * as favoriteService from "../services/favorite.service";

export const addFavorite = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const favorite = await favoriteService.addFavorite(req.user.userId, req.body.pageId);
  sendSuccess(res, 201, favorite, "Added to favorites");
});

export const removeFavorite = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  await favoriteService.removeFavorite(req.user.userId, req.params.pageId);
  sendSuccess(res, 200, null, "Removed from favorites");
});

export const listFavorites = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const favorites = await favoriteService.listFavorites(req.user.userId);
  sendSuccess(res, 200, favorites);
});
