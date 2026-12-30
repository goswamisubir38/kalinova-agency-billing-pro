import Link from "next/link";
import { logout } from "@/app/actions/auth";
export function Sidebar({user}:{user:{name:string;role:string}}) {
 const links=[["Dashboard","/"],["Invoices","/invoices"],["Quotations","/quotations"],["Clients","/clients"],["Services","/services"],["Recurring retainers","/retainers"],["Payments","/payments"],["Expenses","/expenses"],["Reminders","/reminders"],["Reports","/reports"],["Client portal","/portal"],["Team & access","/team"],["Architecture","/architecture"],["Settings","/settings"]];
 return <aside className="sidebar"><div className="brand"><div className="brandmark">K</div><div><strong>KALINOVA AI</strong><small>AGENCY BILLING PRO</small></div></div><div className="navlabel">Workspace</div><nav className="nav">{links.map(([label,href])=><Link href={href} key={href}>{label}</Link>)}</nav><div style={{borderTop:"1px solid #292a2e",marginTop:30,padding:"18px 10px",color:"#aaa",fontSize:12}}>{user.name}<br/><span style={{color:"#777"}}>{user.role}</span><form action={logout} style={{marginTop:12}}><button className="btn" style={{width:"100%"}}>Sign out</button></form></div></aside>;
}
