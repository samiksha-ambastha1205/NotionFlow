import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";
import { ApiError } from "../utils/ApiError";
import * as workspaceService from "../services/workspace.service";

export const createWorkspace = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const workspace = await workspaceService.createWorkspace(req.user.userId, req.body.name, req.body.emoji);
  sendSuccess(res, 201, workspace, "Workspace created");
});

export const listWorkspaces = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const workspaces = await workspaceService.listWorkspaces(req.user.userId);
  sendSuccess(res, 200, workspaces);
});

export const getWorkspace = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const workspace = await workspaceService.getWorkspace(req.params.id, req.user.userId);
  sendSuccess(res, 200, workspace);
});

export const updateWorkspace = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  const workspace = await workspaceService.updateWorkspace(req.params.id, req.user.userId, req.body);
  sendSuccess(res, 200, workspace, "Workspace updated");
});

export const deleteWorkspace = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) throw ApiError.unauthorized();
  await workspaceService.deleteWorkspace(req.params.id, req.user.userId);
  sendSuccess(res, 200, null, "Workspace deleted");
});
