import "dotenv/config";
import { prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

const categorias = ["Mouses", "Teclados", "Headsets", "Monitores", "Cadeiras", "Acessórios"];

const produtos = [
  {
    name: "Mouse Gamer Óptico Falcon RGB",
    description: "Mouse leve com sensor preciso e iluminação RGB personalizável para partidas competitivas.",
    price: 189.9,
    imageUrl: "https://placehold.co/600x400/png?text=Mouse+Gamer+Optico+Falcon+RGB",
    category: "Mouses",
  },
  {
    name: "Mouse Gamer Sem Fio Vortex Pro",
    description: "Mouse sem fio de baixa latência com bateria recarregável para longas sessões de jogo.",
    price: 349.9,
    imageUrl: "https://placehold.co/600x400/png?text=Mouse+Gamer+Sem+Fio+Vortex+Pro",
    category: "Mouses",
  },
  {
    name: "Teclado Mecânico Gamer Orion Red",
    description: "Teclado mecânico compacto com switches lineares e iluminação RGB por tecla.",
    price: 329.9,
    imageUrl: "https://placehold.co/600x400/png?text=Teclado+Mecanico+Gamer+Orion+Red",
    category: "Teclados",
  },
  {
    name: "Teclado Gamer Mecânico Atlas Blue",
    description: "Teclado mecânico de tamanho completo com teclas multimídia e estrutura reforçada.",
    price: 459.9,
    imageUrl: "https://placehold.co/600x400/png?text=Teclado+Gamer+Mecanico+Atlas+Blue",
    category: "Teclados",
  },
  {
    name: "Headset Gamer Surround Pulse",
    description: "Headset confortável com som surround virtual e microfone flexível com redução de ruído.",
    price: 249.9,
    imageUrl: "https://placehold.co/600x400/png?text=Headset+Gamer+Surround+Pulse",
    category: "Headsets",
  },
  {
    name: "Headset Gamer Wireless Nova",
    description: "Headset sem fio com áudio imersivo, microfone destacável e bateria de longa duração.",
    price: 499.9,
    imageUrl: "https://placehold.co/600x400/png?text=Headset+Gamer+Wireless+Nova",
    category: "Headsets",
  },
  {
    name: "Monitor Gamer 24 Polegadas Full HD",
    description: "Monitor Full HD de 24 polegadas com alta taxa de atualização para jogos fluidos.",
    price: 1199.9,
    imageUrl: "https://placehold.co/600x400/png?text=Monitor+Gamer+24+Polegadas+Full+HD",
    category: "Monitores",
  },
  {
    name: "Monitor Gamer 27 Polegadas QHD",
    description: "Monitor QHD de 27 polegadas com painel IPS e cores vibrantes para jogos e criação.",
    price: 2199.9,
    imageUrl: "https://placehold.co/600x400/png?text=Monitor+Gamer+27+Polegadas+QHD",
    category: "Monitores",
  },
  {
    name: "Cadeira Gamer Ergonômica Start",
    description: "Cadeira com apoio lombar ajustável e braços reguláveis para mais conforto durante o jogo.",
    price: 899.9,
    imageUrl: "https://placehold.co/600x400/png?text=Cadeira+Gamer+Ergonomica+Start",
    category: "Cadeiras",
  },
  {
    name: "Cadeira Gamer Reclinável Titan",
    description: "Cadeira reclinável com espuma de alta densidade e almofadas para cabeça e lombar.",
    price: 1699.9,
    imageUrl: "https://placehold.co/600x400/png?text=Cadeira+Gamer+Reclinavel+Titan",
    category: "Cadeiras",
  },
  {
    name: "Mousepad Gamer Extended Control",
    description: "Mousepad extragrande com superfície de controle e base emborrachada antiderrapante.",
    price: 89.9,
    imageUrl: "https://placehold.co/600x400/png?text=Mousepad+Gamer+Extended+Control",
    category: "Acessórios",
  },
  {
    name: "Suporte Gamer para Headset RGB",
    description: "Suporte de mesa para headset com iluminação RGB e base estável para organizar o setup.",
    price: 139.9,
    imageUrl: "https://placehold.co/600x400/png?text=Suporte+Gamer+para+Headset+RGB",
    category: "Acessórios",
  },
];

async function seedCategories() {
  let created = 0;
  let existed = 0;

  for (const name of categorias) {
    const category = await prisma.category.findUnique({ where: { name } });

    await prisma.category.upsert({
      where: { name },
      update: {},
      create: { name },
    });

    if (category) {
      existed++;
    } else {
      created++;
    }
  }

  console.log(`Categorias: ${created} criadas, ${existed} já existentes.`);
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
    console.log("Administrador: 0 criados, 1 já existente.");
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

  console.log("Administrador: 1 criado, 0 já existentes.");
}

async function seedProducts() {
  let created = 0;
  let existed = 0;

  for (const product of produtos) {
    const existingProduct = await prisma.product.findFirst({
      where: { name: product.name },
    });

    if (existingProduct) {
      existed++;
      continue;
    }

    const category = await prisma.category.findUnique({
      where: { name: product.category },
    });

    if (!category) {
      throw new Error(`Categoria não encontrada: ${product.category}`);
    }

    await prisma.product.create({
      data: {
        name: product.name,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        categoryId: category.id,
      },
    });

    created++;
  }

  console.log(`Produtos: ${created} criados, ${existed} já existentes.`);
}

async function seedDemoUser() {
  const name = process.env.DEMO_USER_NAME || "Cliente Teste";
  const email = process.env.DEMO_USER_EMAIL;
  const password = process.env.DEMO_USER_PASSWORD;

  if (!email || !password) {
    console.log("Usuário de demonstração ignorado: configure DEMO_USER_EMAIL e DEMO_USER_PASSWORD no .env (0 criados, 0 já existentes).");
    return;
  }

  if (Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Senha do usuário de demonstração muito longa");
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    if (existingUser.role === "ADMIN") {
      console.warn("Aviso: DEMO_USER_EMAIL já pertence a um ADMIN; usuário de demonstração não foi alterado.");
    }
    console.log("Usuário de demonstração: 0 criados, 1 já existente.");
    return;
  }

  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "USER",
    },
  });

  console.log("Usuário de demonstração: 1 criado, 0 já existentes.");
}

async function runStage(name: string, seed: () => Promise<void>) {
  try {
    await seed();
    return true;
  } catch (error) {
    console.error(`${name} falhou:`, error instanceof Error ? error.message : error);
    return false;
  }
}

async function main() {
  const stages = [
    ["Categorias", seedCategories],
    ["Administrador", seedAdmin],
    ["Produtos", seedProducts],
    ["Usuário de demonstração", seedDemoUser],
  ] as const;
  let failed = false;

  for (const [name, seed] of stages) {
    if (!(await runStage(name, seed))) {
      failed = true;
    }
  }

  if (failed) {
    process.exitCode = 1;
  }
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
