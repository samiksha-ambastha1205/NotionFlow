export interface User {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  createdAt: string;
}

export interface Workspace {
  id: string;
  name: string;
  emoji: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  _count?: { pages: number };
  pages?: Page[];
}

export type PageStatus = "ACTIVE" | "ARCHIVED";

export interface Page {
  id: string;
  title: string;
  content: string;
  icon: string;
  status: PageStatus;
  workspaceId: string;
  authorId: string;
  parentId: string | null;
  archivedAt: string | null;
  createdAt: string;
  updatedAt: string;
  children?: Page[];
  isFavorited?: boolean;
  workspace?: { id: string; name: string; emoji: string };
}

export interface DashboardData {
  recentPages: Page[];
  favorites: Page[];
  workspaceSummary: Workspace[];
  totals: { workspaceCount: number; pageCount: number };
}

export interface ApiSuccess<T> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiFailure {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
