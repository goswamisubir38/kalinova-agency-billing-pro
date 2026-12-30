import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {createHash,randomBytes} from "crypto";
export const runtime="nodejs";
export async function POST(req:Request){
 try{
  const {email,code}=await req.json(); if(typeof email!=="string"||typeof code!=="string"||!/^\d{6}$/.test(code)) return NextResponse.json({error:"Enter the six-digit code."},{status:400});
  const otp=await prisma.clientPortalOtp.findFirst({where:{email:{equals:email.trim(),mode:"insensitive"},consumedAt:null,expiresAt:{gt:new Date()},attempts:{lt:5}},orderBy:{createdAt:"desc"}});
  if(!otp){return NextResponse.json({error:"Code expired or invalid. Request a new code."},{status:400});}
  const hash=createHash("sha256").update(code).digest("hex");
  if(hash!==otp.codeHash){await prisma.clientPortalOtp.update({where:{id:otp.id},data:{attempts:{increment:1}}});return NextResponse.json({error:"Incorrect code."},{status:400});}
  await prisma.clientPortalOtp.update({where:{id:otp.id},data:{consumedAt:new Date()}});
  const token=randomBytes(32).toString("hex"); const tokenHash=createHash("sha256").update(token).digest("hex");
  await prisma.clientPortalSession.create({data:{clientId:otp.clientId,tokenHash,expiresAt:new Date(Date.now()+7*24*60*60*1000)}});
  const res=NextResponse.json({ok:true});res.cookies.set("kai_client_portal",token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",expires:new Date(Date.now()+7*24*60*60*1000)});return res;
 }catch{return NextResponse.json({error:"Unable to verify code."},{status:500});}
}
