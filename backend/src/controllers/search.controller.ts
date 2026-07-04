import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";
import * as searchService from "../services/search.service";

export const search = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const query = typeof req.query.q === "string" ? req.query.q : "";
  const results = await searchService.searchPages(req.user.userId, query);
  sendSuccess(res, 200, results);
});
