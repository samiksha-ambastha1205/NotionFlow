import { prisma } from "../config/prisma";
import { ApiError } from "../utils/ApiError";

export async function createWorkspace(ownerId: string, name: string, emoji?: string) {
  return prisma.workspace.create({
    data: { name, ownerId, ...(emoji ? { emoji } : {}) },
  });
}

export async function listWorkspaces(ownerId: string) {
  return prisma.workspace.findMany({
    where: { ownerId },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: { select: { pages: { where: { status: "ACTIVE" } } } },
    },
  });
}

async function assertOwnership(workspaceId: string, ownerId: string) {
  const workspace = await prisma.workspace.findUnique({ where: { id: workspaceId } });
  if (!workspace) throw ApiError.notFound("Workspace not found");
  if (workspace.ownerId !== ownerId) throw ApiError.forbidden("You do not own this workspace");
  return workspace;
}

export async function getWorkspace(workspaceId: string, ownerId: string) {
  const workspace = await assertOwnership(workspaceId, ownerId);
  const pages = await prisma.page.findMany({
    where: { workspaceId, status: "ACTIVE", parentId: null },
    orderBy: { updatedAt: "desc" },
    include: { children: { where: { status: "ACTIVE" } } },
  });
  return { ...workspace, pages };
}

export async function updateWorkspace(
  workspaceId: string,
  ownerId: string,
  data: { name?: string; emoji?: string }
) {
  await assertOwnership(workspaceId, ownerId);
  return prisma.workspace.update({ where: { id: workspaceId }, data });
}

export async function deleteWorkspace(workspaceId: string, ownerId: string) {
  await assertOwnership(workspaceId, ownerId);
  // Cascade delete removes all pages and favorites tied to this workspace.
  await prisma.workspace.delete({ where: { id: workspaceId } });
}
