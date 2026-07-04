import { prisma } from "../config/prisma";

// Case-insensitive substring search across a user's active pages, scoped by
// title and content. Kept simple (ILIKE via Prisma's `contains` + `mode`)
// since full-text search is out of scope for this project's size; the
// `title` index keeps this fast at demo scale.
export async function searchPages(userId: string, query: string) {
  if (!query.trim()) return [];

  return prisma.page.findMany({
    where: {
      authorId: userId,
      status: "ACTIVE",
      OR: [
        { title: { contains: query, mode: "insensitive" } },
        { content: { contains: query, mode: "insensitive" } },
      ],
    },
    orderBy: { updatedAt: "desc" },
    take: 25,
    include: { workspace: { select: { id: true, name: true, emoji: true } } },
  });
}
