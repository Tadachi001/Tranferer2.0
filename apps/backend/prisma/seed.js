const prisma = require('../src/prismaClient');
const bcrypt = require('bcrypt');

async function main() {
  const password = await bcrypt.hash('password123', 10);

  await prisma.user.create({
    data: {
      email: 'admin@franco.com',
      password,
      role: 'ADMIN',
      firstName: 'Admin',
      lastName: 'Franco',
    },
  });

  await prisma.user.create({
    data: {
      email: 'company@franco.com',
      password,
      role: 'COMPANY',
      firstName: 'Company',
      lastName: 'Franco',
    },
  });

  await prisma.user.create({
    data: {
      email: 'employee@franco.com',
      password,
      role: 'EMPLOYEE',
      firstName: 'Employee',
      lastName: 'Franco',
    },
  });
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
