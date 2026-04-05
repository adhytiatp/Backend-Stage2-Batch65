import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Memulai proses seeding...");

  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  await prisma.$executeRaw`TRUNCATE TABLE "User", "Product", "Order" RESTART IDENTITY CASCADE;`;

  await prisma.user.createMany({
    data: [
      { name: "Adhytia", email: "adhytiahirasawa@gmail.com", points: 20000 },
      { name: "Sasha", email: "udanieru8@gmail.com", points: 5000 },
      { name: "Andini", email: "andini@gmail.com", points: 1000 },
    ],
  });

  await prisma.product.createMany({
    data: [
      { name: "Keyboard", price: 350000, stocks: 10 },
      { name: "Mouse", price: 30000, stocks: 15 },
      { name: "Monitor", price: 700000, stocks: 20 },
      { name: "Case PC", price: 820000, stocks: 9 },
      { name: "Storage 2TB", price: 1000000, stocks: 4 },
      { name: "Power Supply", price: 1200000, stocks: 7 },
      { name: "Motherboard", price: 2750000, stocks: 6 },
      { name: "Bracket Monitor", price: 1000000, stocks: 15 },
      { name: "Gamepad", price: 150000, stocks: 30 },
      { name: "Headset", price: 270000, stocks: 20 },
      { name: "Processor", price: 4300000, stocks: 13 },
      { name: "Laptop", price: 8050000, stocks: 5 },
      { name: "Graphics Card Unit", price: 12000000, stocks: 7 },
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
