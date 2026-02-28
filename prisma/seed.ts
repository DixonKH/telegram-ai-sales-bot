import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const adminEmail = 'admin@domain.com';
  const adminPassword = 'admin123!';

  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  // Agar admin mavjud bo'lmasa, yaratamiz
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashedPassword,
      role: Role.ADMIN,
    },
  });

  console.log('✅ Admin user created or already exists!');
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());