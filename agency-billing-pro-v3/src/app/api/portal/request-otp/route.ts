import {NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {Resend} from "resend";
import {createHash,randomInt} from "crypto";
export const runtime="nodejs";
export async function POST(req:Request){
 try{
  const {email}=await req.json(); if(typeof email!=="string"||!email.includes("@")) return NextResponse.json({error:"Enter a valid email."},{status:400});
  const client=await prisma.client.findFirst({where:{email:{equals:email.trim(),mode:"insensitive"},active:true}});
  // Generic response prevents account enumeration.
  if(!client) return NextResponse.json({ok:true,message:"If this email belongs to an active client, an OTP will be sent."});
  const code=String(randomInt(100000,1000000)); const hash=createHash("sha256").update(code).digest("hex");
  await prisma.clientPortalOtp.updateMany({where:{clientId:client.id,email:client.email!,consumedAt:null},data:{consumedAt:new Date()}});
  await prisma.clientPortalOtp.create({data:{clientId:client.id,email:client.email!,codeHash:hash,expiresAt:new Date(Date.now()+10*60*1000)}});
  if(!process.env.RESEND_API_KEY||!process.env.PORTAL_FROM_EMAIL) return NextResponse.json({error:"Client portal email delivery is not configured. Ask your administrator to configure Resend."},{status:503});
  await new Resend(process.env.RESEND_API_KEY).emails.send({from:process.env.PORTAL_FROM_EMAIL,to:client.email!,subject:"Your KaliNova AI client portal code",text:`Your one-time login code is ${code}. It expires in 10 minutes. If you did not request this, ignore this email.`});
  return NextResponse.json({ok:true,message:"If this email belongs to an active client, an OTP will be sent."});
 }catch{return NextResponse.json({error:"Unable to request OTP right now."},{status:500});}
}
