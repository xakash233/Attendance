import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2] || process.env.RESET_EMAIL;
  const newPassword = process.argv[3] || process.env.RESET_PASSWORD || 'Password@123';

  if (!email) {
    console.error('Usage: node scratch/reset_password.js <email> [newPassword]');
    process.exitCode = 1;
    return;
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(newPassword, salt);

  await prisma.user.update({
    where: { email },
    data: { password: hashedPassword }
  });

  console.log(`Password for ${email} has been reset.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
