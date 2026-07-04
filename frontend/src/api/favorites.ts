import { apiClient } from "./client";
import { ApiSuccess, Page } from "../types";

export async function listFavorites() {
  const { data } = await apiClient.get<ApiSuccess<Page[]>>("/favorites");
  return data.data;
}

export async function addFavorite(pageId: string) {
  await apiClient.post("/favorites", { pageId });
}

export async function removeFavorite(pageId: string) {
  await apiClient.delete(`/favorites/${pageId}`);
}
