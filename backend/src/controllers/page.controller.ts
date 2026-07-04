import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";
import * as pageService from "../services/page.service";

export const createPage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const page = await pageService.createPage(req.user.userId, req.body);
  sendSuccess(res, 201, page, "Page created");
});

export const getPage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const page = await pageService.getPage(req.params.id, req.user.userId);
  sendSuccess(res, 200, page);
});

export const updatePage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const page = await pageService.updatePage(req.params.id, req.user.userId, req.body);
  sendSuccess(res, 200, page, "Page saved");
});

export const deletePage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  await pageService.deletePage(req.params.id, req.user.userId);
  sendSuccess(res, 200, null, "Page deleted");
});

export const archivePage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const page = await pageService.archivePage(req.params.id, req.user.userId);
  sendSuccess(res, 200, page, "Page archived");
});

export const restorePage = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const page = await pageService.restorePage(req.params.id, req.user.userId);
  sendSuccess(res, 200, page, "Page restored");
});

export const listArchivedPages = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const pages = await pageService.listArchivedPages(req.user.userId);
  sendSuccess(res, 200, pages);
});
