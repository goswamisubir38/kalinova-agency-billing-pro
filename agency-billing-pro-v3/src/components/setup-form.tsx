"use client";
import { useState } from "react";
export function SetupForm(){
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setBusy(true);setError("");const data=Object.fromEntries(new FormData(e.currentTarget));const r=await fetch("/api/setup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const j=await r.json();if(!r.ok){setError(j.error||"Setup failed");setBusy(false);return;}location.href="/login";}
 return <form onSubmit={submit} className="stack" style={{marginTop:20}}><div><label>Agency name</label><input className="field" name="organisation" defaultValue="KaliNova AI" required/></div><div><label>Your name</label><input className="field" name="name" required/></div><div><label>Admin email</label><input className="field" type="email" name="email" required/></div><div><label>Password (minimum 12 characters)</label><input className="field" type="password" name="password" minLength={12} required/></div>{error&&<div className="notice">{error}</div>}<button disabled={busy} className="btn primary">{busy?"Creating…":"Create administrator"}</button></form>
}
