import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import ProductCard from "@/app/components/ProductCard";
import { prisma } from "@/lib/prisma";

type CatalogoProps = {
  searchParams: Promise<{ categoria?: string | string[] }>;
};

export default function Catalogo({ searchParams }: CatalogoProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl p-6">
          <h1 className="text-2xl font-bold text-slate-900">Catálogo</h1>
          <p className="mt-4 text-slate-500">Carregando catálogo...</p>
        </main>
      }
    >
      <CatalogoContent searchParams={searchParams} />
    </Suspense>
  );
}

async function CatalogoContent({ searchParams }: CatalogoProps) {
  await connection();

  const { categoria } = await searchParams;
  const temFiltro = categoria !== undefined;
  const categoriaId =
    typeof categoria === "string" && /^\d+$/.test(categoria)
      ? Number(categoria)
      : Number.NaN;

  const categorias = await prisma.category.findMany({
    orderBy: { id: "asc" },
  });
  const categoriaSelecionada = categorias.find(
    (item) => item.id === categoriaId,
  );

  const produtos = temFiltro
    ? categoriaSelecionada
      ? await prisma.product.findMany({
          where: { categoryId: categoriaSelecionada.id },
          orderBy: { createdAt: "desc" },
        })
      : []
    : await prisma.product.findMany({
        orderBy: { createdAt: "desc" },
      });

  return (
    <main className="mx-auto max-w-6xl p-6">
      <h1 className="text-2xl font-bold text-slate-900">Catálogo</h1>

      <nav
        aria-label="Filtrar produtos por categoria"
        className="mt-4 flex flex-wrap gap-2"
      >
        <Link
          href="/catalogo"
          aria-current={!temFiltro ? "page" : undefined}
          className={`rounded-lg border px-4 py-2 font-medium ${
            !temFiltro
              ? "border-blue-700 bg-blue-700 text-white"
              : "border-slate-300 text-slate-700 hover:border-blue-700 hover:text-blue-700"
          }`}
        >
          Todos
        </Link>
        {categorias.map((item) => {
          const selecionada = categoriaSelecionada?.id === item.id;

          return (
            <Link
              key={item.id}
              href={`/catalogo?categoria=${item.id}`}
              aria-current={selecionada ? "page" : undefined}
              className={`rounded-lg border px-4 py-2 font-medium ${
                selecionada
                  ? "border-blue-700 bg-blue-700 text-white"
                  : "border-slate-300 text-slate-700 hover:border-blue-700 hover:text-blue-700"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      {produtos.length === 0 ? (
        <p className="mt-6 text-slate-600">
          {temFiltro
            ? "Nenhum produto nesta categoria"
            : "Nenhum produto cadastrado"}
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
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
      )}
    </main>
  );
}
