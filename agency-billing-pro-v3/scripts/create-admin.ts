import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma=new PrismaClient();
async function main(){
 const [name,email,password]=process.argv.slice(2);
 if(!name||!email||!password||password.length<12){throw new Error('Usage: npm run admin:create -- "Full Name" email@example.com "StrongPassword12+"');}
 const hash=await bcrypt.hash(password,12);
 const user=await prisma.user.create({data:{name,email:email.toLowerCase(),passwordHash:hash,role:Role.ADMIN}});
 console.log(`Created admin ${user.email}`);
}
main().catch(e=>{console.error(e);process.exit(1)}).finally(()=>prisma.$disconnect());
