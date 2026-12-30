"use server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession } from "@/lib/auth";
import bcrypt from "bcryptjs";

export async function login(formData: FormData) {
 const email=String(formData.get("email")||"").trim().toLowerCase();
 const password=String(formData.get("password")||"");
 const user=await prisma.user.findUnique({where:{email}});
 if(!user || !user.active || !(await bcrypt.compare(password,user.passwordHash))) redirect("/login?error=invalid");
 await createSession({id:user.id,role:user.role,email:user.email});
 redirect("/");
}
export async function logout() { await destroySession(); redirect("/login"); }
