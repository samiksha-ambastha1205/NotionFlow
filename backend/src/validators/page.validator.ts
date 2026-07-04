import { z } from "zod";

export const createPageSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, "Title is required").max(200),
    content: z.string().max(50_000).optional(),
    icon: z.string().max(8).optional(),
    workspaceId: z.string().uuid("Invalid workspace id"),
    parentId: z.string().uuid("Invalid parent page id").optional().nullable(),
  }),
});

export const updatePageSchema = z.object({
  params: z.object({ id: z.string().uuid("Invalid page id") }),
  body: z.object({
    title: z.string().trim().min(1).max(200).optional(),
    content: z.string().max(50_000).optional(),
    icon: z.string().max(8).optional(),
    parentId: z.string().uuid().optional().nullable(),
  }),
});

export const pageIdParamSchema = z.object({
  params: z.object({ id: z.string().uuid("Invalid page id") }),
});
