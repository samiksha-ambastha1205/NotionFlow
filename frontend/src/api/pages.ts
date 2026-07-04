import { apiClient } from "./client";
import { ApiSuccess, Page } from "../types";

export async function createPage(payload: {
  title: string;
  workspaceId: string;
  parentId?: string | null;
  content?: string;
  icon?: string;
}) {
  const { data } = await apiClient.post<ApiSuccess<Page>>("/pages", payload);
  return data.data;
}

export async function getPage(id: string) {
  const { data } = await apiClient.get<ApiSuccess<Page>>(`/pages/${id}`);
  return data.data;
}

export async function updatePage(id: string, payload: Partial<Pick<Page, "title" | "content" | "icon" | "parentId">>) {
  const { data } = await apiClient.patch<ApiSuccess<Page>>(`/pages/${id}`, payload);
  return data.data;
}

export async function deletePage(id: string) {
  await apiClient.delete(`/pages/${id}`);
}

export async function archivePage(id: string) {
  const { data } = await apiClient.post<ApiSuccess<Page>>(`/pages/${id}/archive`);
  return data.data;
}

export async function restorePage(id: string) {
  const { data } = await apiClient.post<ApiSuccess<Page>>(`/pages/${id}/restore`);
  return data.data;
}

export async function listArchivedPages() {
  const { data } = await apiClient.get<ApiSuccess<Page[]>>("/pages/archived");
  return data.data;
}
