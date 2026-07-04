import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";

async function assertPageAccess(pageId: string, userId: string) {
  const page = await prisma.page.findUnique({ where: { id: pageId } });
  if (!page) throw ApiError.notFound("Page not found");
  if (page.authorId !== userId) throw ApiError.forbidden("You do not have access to this page");
  return page;
}

async function assertWorkspaceAccess(workspaceId: string, userId: string) {
  const workspace = await prisma.workspace.findUnique({ where: { id: workspaceId } });
  if (!workspace) throw ApiError.notFound("Workspace not found");
  if (workspace.ownerId !== userId) throw ApiError.forbidden("You do not have access to this workspace");
}

export async function createPage(
  authorId: string,
  input: { title: string; content?: string; icon?: string; workspaceId: string; parentId?: string | null }
) {
  await assertWorkspaceAccess(input.workspaceId, authorId);

  if (input.parentId) {
    const parent = await prisma.page.findUnique({ where: { id: input.parentId } });
    if (!parent || parent.workspaceId !== input.workspaceId) {
      throw ApiError.badRequest("Parent page must belong to the same workspace");
    }
  }

  return prisma.page.create({
    data: {
      title: input.title,
      content: input.content ?? "",
      icon: input.icon ?? "📄",
      workspaceId: input.workspaceId,
      authorId,
      parentId: input.parentId ?? null,
    },
  });
}

export async function getPage(pageId: string, userId: string) {
  const page = await assertPageAccess(pageId, userId);
  const [children, isFavorited] = await Promise.all([
    prisma.page.findMany({ where: { parentId: pageId, status: "ACTIVE" }, orderBy: { updatedAt: "desc" } }),
    prisma.favorite.findUnique({ where: { userId_pageId: { userId, pageId } } }),
  ]);
  return { ...page, children, isFavorited: Boolean(isFavorited) };
}

export async function updatePage(
  pageId: string,
  userId: string,
  data: { title?: string; content?: string; icon?: string; parentId?: string | null }
) {
  const page = await assertPageAccess(pageId, userId);

  if (data.parentId) {
    if (data.parentId === pageId) throw ApiError.badRequest("A page cannot be its own parent");
    const parent = await prisma.page.findUnique({ where: { id: data.parentId } });
    if (!parent || parent.workspaceId !== page.workspaceId) {
      throw ApiError.badRequest("Parent page must belong to the same workspace");
    }
  }

  return prisma.page.update({ where: { id: pageId }, data });
}

export async function deletePage(pageId: string, userId: string) {
  await assertPageAccess(pageId, userId);
  // Cascade delete removes child pages and favorites referencing this page.
  await prisma.page.delete({ where: { id: pageId } });
}

export async function archivePage(pageId: string, userId: string) {
  await assertPageAccess(pageId, userId);
  return prisma.page.update({
    where: { id: pageId },
    data: { status: "ARCHIVED", archivedAt: new Date() },
  });
}

export async function restorePage(pageId: string, userId: string) {
  await assertPageAccess(pageId, userId);
  return prisma.page.update({
    where: { id: pageId },
    data: { status: "ACTIVE", archivedAt: null },
  });
}

export async function listArchivedPages(userId: string) {
  return prisma.page.findMany({
    where: { authorId: userId, status: "ARCHIVED" },
    orderBy: { archivedAt: "desc" },
  });
}
