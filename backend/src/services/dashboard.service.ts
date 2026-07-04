import { prisma } from "../config/prisma";

export async function getDashboard(userId: string) {
  const [recentPages, favorites, workspaces, workspaceCount, pageCount] = await Promise.all([
    prisma.page.findMany({
      where: { authorId: userId, status: "ACTIVE" },
      orderBy: { updatedAt: "desc" },
      take: 6,
      include: { workspace: { select: { id: true, name: true, emoji: true } } },
    }),
    prisma.favorite.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { page: true },
    }),
    prisma.workspace.findMany({
      where: { ownerId: userId },
      orderBy: { updatedAt: "desc" },
      take: 5,
      include: { _count: { select: { pages: { where: { status: "ACTIVE" } } } } },
    }),
    prisma.workspace.count({ where: { ownerId: userId } }),
    prisma.page.count({ where: { authorId: userId, status: "ACTIVE" } }),
  ]);

  return {
    recentPages,
    favorites: favorites.filter((f) => f.page.status === "ACTIVE").map((f) => f.page),
    workspaceSummary: workspaces,
    totals: { workspaceCount, pageCount },
  };
}
