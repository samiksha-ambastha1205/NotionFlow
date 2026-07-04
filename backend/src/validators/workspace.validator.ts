import { z } from "zod";

export const createWorkspaceSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1, "Workspace name is required").max(60),
    emoji: z.string().trim().max(8).optional(),
  }),
});

export const updateWorkspaceSchema = z.object({
  params: z.object({ id: z.string().uuid("Invalid workspace id") }),
  body: z.object({
    name: z.string().trim().min(1).max(60).optional(),
    emoji: z.string().trim().max(8).optional(),
  }),
});

export const workspaceIdParamSchema = z.object({
  params: z.object({ id: z.string().uuid("Invalid workspace id") }),
});
