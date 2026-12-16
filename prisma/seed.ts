import "dotenv/config";
import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

const categorias = ["Mouses", "Teclados", "Headsets", "Monitores", "Cadeiras", "Acessórios"];

async function seedCategories() {
  for (const name of categorias) {
    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }
  console.log(`${categorias.length} categorias garantidas`);
}

async function seedAdmin() {
  const name = process.env.ADMIN_NAME || "Admin";
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("Configure ADMIN_EMAIL e ADMIN_PASSWORD no .env");
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Senha muito longa");
  }

  const existente = await prisma.user.findUnique({ where: { email } });

  if (existente) {
    if (existente.role !== "ADMIN") {
      throw new Error("Este e-mail pertence a um usuário comum");
    }
    console.log("Administrador já cadastrado");
    return;
  }

  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "ADMIN",
    },
  });

  console.log("Administrador criado com sucesso!");
}

async function main() {
  await seedCategories();
  await seedAdmin();
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });