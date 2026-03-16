const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const users = await prisma.user.findMany().catch(console.error);
  console.log(users ? users.map(u => ({ email: u.email, id: u.id, credits: u.credits })) : "Query failed");
}
main().finally(() => prisma.$disconnect());
