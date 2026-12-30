import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { SetupForm } from "@/components/setup-form";
export const dynamic="force-dynamic";
export default async function Setup() {
 const count=await prisma.user.count();
 if(count>0) redirect("/login");
 return <main className="auth"><section className="authcard"><div className="eyebrow">FIRST-TIME CONFIGURATION</div><h1>Set up KaliNova AI</h1><p className="muted">Create your organisation and first administrator. This setup closes automatically after the first admin is created.</p><SetupForm/></section></main>;
}
