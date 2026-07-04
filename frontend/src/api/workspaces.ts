import { apiClient } from "./client";
import { ApiSuccess, Workspace } from "../types";

export async function listWorkspaces() {
  const { data } = await apiClient.get<ApiSuccess<Workspace[]>>("/workspaces");
  return data.data;
}

export async function getWorkspace(id: string) {
  const { data } = await apiClient.get<ApiSuccess<Workspace>>(`/workspaces/${id}`);
  return data.data;
}

export async function createWorkspace(name: string, emoji?: string) {
  const { data } = await apiClient.post<ApiSuccess<Workspace>>("/workspaces", { name, emoji });
  return data.data;
}

export async function updateWorkspace(id: string, payload: { name?: string; emoji?: string }) {
  const { data } = await apiClient.patch<ApiSuccess<Workspace>>(`/workspaces/${id}`, payload);
  return data.data;
}

export async function deleteWorkspace(id: string) {
  await apiClient.delete(`/workspaces/${id}`);
}
