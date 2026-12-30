"use client";
import { useState } from "react";
export function TeamCreate() {
 const [open,setOpen]=useState(false),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>) {
  e.preventDefault(); setBusy(true); setError("");
  const data=Object.fromEntries(new FormData(e.currentTarget));
  const r=await fetch("/api/team",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  const j=await r.json();
  if(!r.ok){setError(j.error||"Could not create user");setBusy(false);return;}
  location.reload();
 }
 return <><button className="btn primary" onClick={()=>setOpen(true)}>＋ Add team member</button>{open&&<div style={{position:"fixed",inset:0,background:"#0008",zIndex:20,display:"grid",placeItems:"center",padding:16}}><div className="panel" style={{width:"min(520px,100%)"}}><div className="panelhead"><h3>Add team member</h3><button className="btn" onClick={()=>setOpen(false)}>Close</button></div><form onSubmit={submit} className="stack"><div><label>Full name</label><input className="field" name="name" required minLength={2}/></div><div><label>Email</label><input className="field" type="email" name="email" required/></div><div><label>Temporary password (12+ characters)</label><input className="field" type="password" name="password" required minLength={12}/></div><div><label>Role</label><select className="field" name="role"><option value="STAFF">Staff</option><option value="ACCOUNTANT">Accountant</option><option value="VIEWER">Viewer</option><option value="ADMIN">Admin</option></select></div>{error&&<div className="notice">{error}</div>}<button className="btn primary" disabled={busy}>{busy?"Creating…":"Create account"}</button></form></div></div>}</>;
}
