import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function run() {
  const users = await prisma.user.findMany({ select: { id: true, name: true, email: true } });
  console.log('--- USERS ---');
  console.log(users);
  
  const groups = await prisma.group.findMany();
  console.log('--- GROUPS ---');
  console.log(groups);
  
  const memberships = await prisma.groupMembership.findMany();
  console.log('--- MEMBERSHIPS ---');
  console.log(memberships);
}

run().catch(console.error).finally(() => prisma.$disconnect());
