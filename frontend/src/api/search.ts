import { apiClient } from "./client";
import { ApiSuccess, Page } from "../types";

export async function searchPages(query: string) {
  const { data } = await apiClient.get<ApiSuccess<Page[]>>("/search", { params: { q: query } });
  return data.data;
}
