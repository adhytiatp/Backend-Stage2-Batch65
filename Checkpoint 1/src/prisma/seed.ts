import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Memulai proses seeding...");

  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  await prisma.$executeRaw`TRUNCATE TABLE "User", "Product", "Order" RESTART IDENTITY CASCADE;`;

  await prisma.user.createMany({
    data: [
      {
        name: "Adhytia",
        email: "adhytiahirasawa@gmail.com",
        points: 20000,
        password: await bcrypt.hash("password123", 10),
        role: "ADMIN",
      },
      {
        name: "Sasha",
        email: "udanieru8@gmail.com",
        points: 5000,
        password: await bcrypt.hash("password123", 10),
        role: "USER",
      },
      {
        name: "Andini",
        email: "andini@gmail.com",
        points: 1000,
        password: await bcrypt.hash("password123", 10),
        role: "USER",
      },
    ],
  });

  await prisma.product.createMany({
    data: [
      { name: "Keyboard", price: 350000, stock: 10 },
      { name: "Mouse", price: 30000, stock: 15 },
      { name: "Monitor", price: 700000, stock: 20 },
      { name: "Case PC", price: 820000, stock: 9 },
      { name: "Storage 2TB", price: 1000000, stock: 4 },
      { name: "Power Supply", price: 1200000, stock: 7 },
      { name: "Motherboard", price: 2750000, stock: 6 },
      { name: "Bracket Monitor", price: 1000000, stock: 15 },
      { name: "Gamepad", price: 150000, stock: 30 },
      { name: "Headset", price: 270000, stock: 20 },
      { name: "Processor", price: 4300000, stock: 13 },
      { name: "Laptop", price: 8050000, stock: 5 },
      { name: "Graphics Card Unit", price: 12000000, stock: 7 },
    ],
  });

  await prisma.order.createMany({
    data: [
      { userId: 1, productId: 1, quantity: 2 },
      { userId: 1, productId: 2, quantity: 1 },
      { userId: 2, productId: 3, quantity: 1 },
      { userId: 3, productId: 4, quantity: 4 },
    ],
  });

  console.log("Seeding selesai!");
}

main()
  .catch((e) => {
    console.error("Error while seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
