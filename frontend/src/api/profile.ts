import { apiClient } from "./client";
import { ApiSuccess, User } from "../types";

export async function getProfile() {
  const { data } = await apiClient.get<ApiSuccess<User>>("/profile");
  return data.data;
}

export async function updateProfile(payload: { name?: string; avatarColor?: string }) {
  const { data } = await apiClient.patch<ApiSuccess<User>>("/profile", payload);
  return data.data;
}

export async function changePassword(payload: { currentPassword: string; newPassword: string }) {
  await apiClient.post("/profile/change-password", payload);
}
