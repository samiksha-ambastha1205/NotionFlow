import { apiClient } from "./client";
import { ApiSuccess, User } from "../types";

interface AuthResult {
  user: User;
  token: string;
}

export async function signup(name: string, email: string, password: string) {
  const { data } = await apiClient.post<ApiSuccess<AuthResult>>("/auth/signup", { name, email, password });
  return data.data;
}

export async function login(email: string, password: string) {
  const { data } = await apiClient.post<ApiSuccess<AuthResult>>("/auth/login", { email, password });
  return data.data;
}
