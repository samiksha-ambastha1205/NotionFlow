import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";

export async function addFavorite(userId: string, pageId: string) {
  const page = await prisma.page.findUnique({ where: { id: pageId } });
  if (!page) throw ApiError.notFound("Page not found");
  if (page.authorId !== userId) throw ApiError.forbidden("You do not have access to this page");

  return prisma.favorite.upsert({
    where: { userId_pageId: { userId, pageId } },
    update: {},
    create: { userId, pageId },
  });
}

export async function removeFavorite(userId: string, pageId: string) {
  await prisma.favorite.deleteMany({ where: { userId, pageId } });
}

export async function listFavorites(userId: string) {
  const favorites = await prisma.favorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { page: true },
  });
  return favorites
    .filter((f) => f.page.status === "ACTIVE")
    .map((f) => f.page);
}
