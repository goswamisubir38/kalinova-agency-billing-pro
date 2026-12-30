import { PrismaClient } from "@prisma/client";
const prisma=new PrismaClient();
async function main(){
 let org=await prisma.organisation.findFirst();
 if(!org) org=await prisma.organisation.create({data:{name:"KaliNova AI",state:"West Bengal",country:"India",invoicePrefix:"KAI",defaultCurrency:"INR",terms:"Payment due within 7 days."}});
 const services=[
  ["SEO Management","SEO","9983",15000,18],
  ["Local SEO","SEO","9983",8000,18],
  ["Social Media Management","Social Media","9983",12000,18],
  ["Google Ads Management","Performance Marketing","9983",10000,18],
  ["Meta Ads Management","Performance Marketing","9983",10000,18],
  ["Website Development","Development","9983",25000,18],
  ["Marketing Consultation","Consulting","9983",5000,18]
 ] as const;
 for(const [name,category,sacCode,rate,taxRate] of services){
  await prisma.service.upsert({where:{organisationId_name:{organisationId:org.id,name}},update:{},create:{organisationId:org.id,name,category,sacCode,rate,taxRate}});
 }
 console.log("KaliNova AI organisation and default service catalogue are ready.");
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>prisma.$disconnect());
