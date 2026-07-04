import { apiClient } from "./client";
import { ApiSuccess, DashboardData } from "../types";

export async function getDashboard() {
  const { data } = await apiClient.get<ApiSuccess<DashboardData>>("/dashboard");
  return data.data;
}
