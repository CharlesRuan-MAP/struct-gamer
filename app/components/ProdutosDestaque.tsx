import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import ProductCard from "./ProductCard";

type ProdutosDestaqueProps = {
  limite?: number;
  className?: string;
};

export default async function ProdutosDestaque({
  limite = 8,
  className = "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",
}: ProdutosDestaqueProps) {
  await connection();

  const produtos = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    take: limite,
  });

  if (produtos.length === 0) {
    return (
      <p className="mt-4 text-slate-600">Nenhum produto cadastrado ainda.</p>
    );
  }

  return (
    <div className={`mt-4 ${className}`}>
      {produtos.map((produto) => (
        <ProductCard
          key={produto.id}
          id={produto.id}
          nome={produto.name}
          preco={produto.price}
          imagem={produto.imageUrl}
        />
      ))}
    </div>
  );
}