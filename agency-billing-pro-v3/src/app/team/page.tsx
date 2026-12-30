import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Sidebar } from "@/components/sidebar";
import { TeamCreate } from "@/components/team-create";

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const actor = await getSession();
  if (!actor) redirect("/login");
  if (actor.role !== "ADMIN") redirect("/");
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, active: true, createdAt: true },
    orderBy: { createdAt: "asc" }
  });
  return <div className="shell"><Sidebar user={actor}/><main className="workspace">
    <header className="topbar">Workspace / Team <span>{actor.name}</span></header>
    <div className="content">
      <div className="pagehead"><div><div className="eyebrow">ACCESS CONTROL</div><h1>Team members</h1><p className="muted">Create login accounts for authorised agency staff.</p></div><TeamCreate/></div>
      <section className="panel"><div className="tablewrap"><table className="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Joined</th></tr></thead><tbody>
        {users.map(u=><tr key={u.id}><td className="strong">{u.name}</td><td>{u.email}</td><td>{u.role}</td><td><span className={`pill ${u.active?"green":"red"}`}>{u.active?"Active":"Disabled"}</span></td><td>{u.createdAt.toLocaleDateString("en-IN")}</td></tr>)}
      </tbody></table></div></section>
      <div className="notice">New accounts receive the password set by the administrator. Share credentials securely and ask each team member to use a unique password. Account disable/reset controls are a subsequent enhancement.</div>
    </div>
  </main></div>;
}
