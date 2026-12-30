import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(12),
  role: z.enum(["ADMIN", "ACCOUNTANT", "STAFF", "VIEWER"])
});

export async function GET() {
  const actor = await getSession();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "ADMIN") return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, active: true, createdAt: true },
    orderBy: { createdAt: "asc" }
  });
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  const actor = await getSession();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "ADMIN") return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  try {
    const input = schema.parse(await req.json());
    const email = input.email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return NextResponse.json({ error: "A user with this email already exists." }, { status: 409 });
    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await prisma.user.create({
      data: { name: input.name, email, passwordHash, role: input.role }
    });
    await prisma.auditLog.create({
      data: { userId: actor.id, action: "TEAM_USER_CREATED", entityType: "User", entityId: user.id }
    });
    return NextResponse.json({ id: user.id, name: user.name, email: user.email, role: user.role }, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Unable to create user" }, { status: 400 });
  }
}
