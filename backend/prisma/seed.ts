import { PrismaClient } from "@prisma/client";

import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const user = await prisma.user.upsert({
    where: { email: "demo@notionflow.dev" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@notionflow.dev",
      passwordHash,
      avatarColor: "#6366F1",
    },
  });

  const workspace = await prisma.workspace.create({
    data: {
      name: "Product Team",
      emoji: "🚀",
      ownerId: user.id,
    },
  });

  const parentPage = await prisma.page.create({
    data: {
      title: "Q3 Roadmap",
      content: "High-level plan for the quarter.",
      icon: "🗺️",
      workspaceId: workspace.id,
      authorId: user.id,
    },
  });

  await prisma.page.create({
    data: {
      title: "Launch Checklist",
      content: "Pre-launch tasks and owners.",
      icon: "✅",
      workspaceId: workspace.id,
      authorId: user.id,
      parentId: parentPage.id,
    },
  });

  console.log("Seed complete. Login with demo@notionflow.dev / Password123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
