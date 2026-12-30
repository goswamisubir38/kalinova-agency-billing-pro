import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
const schema=z.object({organisation:z.string().min(2),name:z.string().min(2),email:z.email(),password:z.string().min(12)});
export async function POST(req:Request){
 try{
  if(await prisma.user.count()>0)return NextResponse.json({error:"Initial setup has already been completed."},{status:403});
  const input=schema.parse(await req.json());
  const passwordHash=await bcrypt.hash(input.password,12);
  await prisma.$transaction(async tx=>{
   const org=await tx.organisation.create({data:{name:input.organisation,state:"West Bengal",country:"India"}});
   await tx.user.create({data:{name:input.name,email:input.email.toLowerCase(),passwordHash,role:"ADMIN"}});
   await tx.auditLog.create({data:{action:"INITIAL_SETUP",entityType:"Organisation",entityId:org.id}});
  });
  return NextResponse.json({ok:true});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid setup data"},{status:400});}
}
