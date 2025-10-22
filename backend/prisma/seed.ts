/**
 * Seed script - creates test users, tasks, and a comment
 *
 * Run: npm run seed
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  const pass = await bcrypt.hash("password123", 10);

  // create admin and user if not exist
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@example.com",
      password: pass,
      role: "ADMIN"
    }
  });

  const user = await prisma.user.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      name: "Test User",
      email: "user@example.com",
      password: pass,
      role: "USER"
    }
  });

  // create tasks
  const task1 = await prisma.task.create({
    data: {
      title: "Welcome task",
      description: "This is your first task",
      status: "TODO",
      priority: "MEDIUM",
      creatorId: admin.id,
      assigneeId: user.id,
      tags: "intro,getting_started",
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    }
  });

  const task2 = await prisma.task.create({
    data: {
      title: "Finish assignment",
      description: "Complete the fullstack assignment",
      status: "IN_PROGRESS",
      priority: "HIGH",
      creatorId: admin.id,
      assigneeId: user.id,
      tags: "assignment,frontend,backend",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    }
  });

  // optional: add a comment to the first task
  await prisma.comment.create({
    data: {
      content: "This is a sample comment on your first task.",
      taskId: task1.id,
      userId: user.id,
    }
  });

  console.log("✅ Seeded: admin@example.com / user@example.com (password: password123)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
