import { PrismaClient } from "../src/generated/prisma/index.js";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@practo.com" },
    update: {},
    create: {
      name: "Super Admin",
      email: "admin@practo.com",
      password: hashedPassword,
      role: "SUPER_ADMIN",
    },
  });

  // NEW SUPER ADMIN USER
  const hashedPassword3 = await bcrypt.hash("Admin@123", 10);

  await prisma.user.upsert({
    where: { email: "admin@gamyam.com" },
    update: {},
    create: {
      name: "Sai Roshan",
      email: "admin@gamyam.com",
      password: hashedPassword3,
      role: "SUPER_ADMIN"
    }
  });

  console.log("Super Admins created successfully!");
  console.log("Email: admin@practo.com / admin@gamyam.com");
  console.log("Password: Admin@123");
}

main()
  .then(() => prisma.$disconnect())
  .catch((err) => {
    console.error("Seed error:", err);
    prisma.$disconnect();
    process.exit(1);
  });
