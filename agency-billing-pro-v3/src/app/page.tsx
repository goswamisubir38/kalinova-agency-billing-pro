import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { Sidebar } from "@/components/sidebar";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getSession();
  if (!user) redirect("/login");
  const org = await prisma.organisation.findFirst();
  if (!org) redirect("/setup");
  const [clients, invoices, payments, expenses, recent] = await Promise.all([
    prisma.client.count({ where: { organisationId: org.id, active: true } }),
    prisma.invoice.findMany({ where: { organisationId: org.id, status: { not: "VOID" } }, select: { total: true, status: true } }),
    prisma.payment.findMany({ where: { organisationId: org.id }, select: { amount: true } }),
    prisma.expense.findMany({ where: { organisationId: org.id }, select: { amount: true } }),
    prisma.invoice.findMany({ where: { organisationId: org.id }, include: { client: true }, orderBy: { createdAt: "desc" }, take: 8 })
  ]);
  const invoiced = invoices.reduce((s,x)=>s+Number(x.total),0);
  const collected = payments.reduce((s,x)=>s+Number(x.amount),0);
  const expenseTotal = expenses.reduce((s,x)=>s+Number(x.amount),0);
  const outstanding = Math.max(0,invoiced-collected);
  return <div className="shell"><Sidebar user={user}/><main className="workspace"><header className="topbar"><span className="muted">Workspace / Dashboard</span><span>{user.name} · {user.role}</span></header><div className="content">
    <div className="pagehead"><div><div className="eyebrow">KALINOVA AI · FINANCE</div><h1>Agency overview</h1><p className="muted">Your billing, collections and client activity in one place.</p></div><div className="quick"><a className="btn primary" href="/invoices/new">＋ Create invoice</a><a className="btn" href="/clients/new">＋ Add client</a></div></div>
    <div className="cards">
      <Metric label="Total invoiced" value={formatMoney(invoiced)}/>
      <Metric label="Collected" value={formatMoney(collected)}/>
      <Metric label="Outstanding" value={formatMoney(outstanding)}/>
      <Metric label="Clients" value={String(clients)}/>
    </div>
    <div className="grid2"><section className="panel"><div className="panelhead"><h3>Recent invoices</h3><a className="muted" href="/invoices">View all →</a></div><div className="tablewrap"><table className="table"><thead><tr><th>Invoice</th><th>Client</th><th>Due date</th><th>Amount</th><th>Status</th></tr></thead><tbody>{recent.map(i=><tr key={i.id}><td className="strong">{i.invoiceNumber}</td><td>{i.client.companyName}</td><td>{i.dueDate.toLocaleDateString("en-IN")}</td><td>{formatMoney(Number(i.total),i.currency)}</td><td><span className={`pill ${i.status==="PAID"?"green":i.status==="OVERDUE"?"red":""}`}>{i.status.replace("_"," ")}</span></td></tr>)}{!recent.length&&<tr><td colSpan={5} className="muted">No invoices yet. Create your first invoice.</td></tr>}</tbody></table></div></section>
    <section className="panel"><div className="panelhead"><h3>Financial snapshot</h3><span className="pill">All time</span></div><div className="listline"><span className="muted">Active clients</span><b>{clients}</b></div><div className="listline"><span className="muted">Invoices created</span><b>{invoices.length}</b></div><div className="listline"><span className="muted">Expenses recorded</span><b>{formatMoney(expenseTotal)}</b></div><div className="listline"><span className="muted">Collections less expenses</span><b>{formatMoney(collected-expenseTotal)}</b></div><div className="notice" style={{marginTop:16}}>Financial summaries reflect records entered in the application. They are not audited accounts or GST returns.</div></section></div>
  </div></main></div>;
}
function Metric({label,value}:{label:string;value:string}) { return <div className="card metric"><div className="label">{label}</div><div className="value">{value}</div><span className="muted" style={{fontSize:11}}>KaliNova AI</span></div>; }
