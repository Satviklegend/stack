import { NextResponse } from "next/server";
import { getAuthUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { goalSchema, habitSchema, prioritySchema } from "@/lib/validations";

export async function GET() {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [goals, habits, priorities] = await Promise.all([
    prisma.goal.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.habit.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.priority.findMany({ where: { userId: user.id }, orderBy: { level: "desc" } })
  ]);

  return NextResponse.json({ goals, habits, priorities });
}

export async function POST(request: Request) {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const goal = goalSchema.safeParse(body.goal);
  const habit = habitSchema.safeParse(body.habit);
  const priority = prioritySchema.safeParse(body.priority);

  const operations = [];
  if (goal.success) {
    operations.push(
      prisma.goal.create({
        data: {
          ...goal.data,
          description: goal.data.description || null,
          userId: user.id
        }
      })
    );
  }

  if (habit.success) {
    operations.push(
      prisma.habit.create({
        data: {
          ...habit.data,
          preferredAt: habit.data.preferredAt || null,
          userId: user.id
        }
      })
    );
  }

  if (priority.success) {
    operations.push(
      prisma.priority.create({
        data: {
          ...priority.data,
          userId: user.id
        }
      })
    );
  }

  if (operations.length === 0) {
    return NextResponse.json({ error: "No valid profile payload supplied" }, { status: 400 });
  }

  await Promise.all(operations);
  const [goals, habits, priorities] = await Promise.all([
    prisma.goal.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.habit.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.priority.findMany({ where: { userId: user.id }, orderBy: { level: "desc" } })
  ]);

  return NextResponse.json({ goals, habits, priorities }, { status: 201 });
}
