import { z } from "zod";

export const addFavoriteSchema = z.object({
  body: z.object({
    pageId: z.string().uuid("Invalid page id"),
  }),
});

export const removeFavoriteSchema = z.object({
  params: z.object({ pageId: z.string().uuid("Invalid page id") }),
});
