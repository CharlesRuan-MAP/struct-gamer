import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import ProdutoAcoes from "../../components/ProdutoAcoes";

type ProdutoPageProps = {
  params: Promise<{ id: string }>;
};

async function DetalheProduto({ params }: ProdutoPageProps) {
  const { id } = await params;
  await connection();

  const produtoId = Number(id);
  if (!Number.isInteger(produtoId)) {
    notFound();
  }

  const produto = await prisma.product.findUnique({
    where: { id: produtoId },
    include: { category: true },
  });

  if (!produto) {
    notFound();
  }

  const preco = produto.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
      {/* Foto grande */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {produto.imageUrl ? (
          <img
            src={produto.imageUrl}
            alt={produto.name}
            className="aspect-square w-full object-cover"
          />
        ) : (
          <div className="aspect-square w-full bg-blue-200" />
        )}
      </div>

      {/* Informações */}
      <div>
        {produto.category && (
          <span className="inline-block rounded-md bg-sky-50 px-3 py-1 text-sm font-medium text-blue-700">
            {produto.category.name}
          </span>
        )}

        <h1 className="mt-3 text-2xl font-bold text-slate-900 md:text-3xl">
          {produto.name}
        </h1>

        <p className="mt-4 inline-block rounded-md bg-lime-400 px-3 py-1 text-2xl font-bold text-slate-900">
          {preco}
        </p>

        <section className="mt-6">
          <h2 className="font-semibold text-slate-900">Descrição</h2>
          <p className="mt-2 text-slate-600">
            {produto.description ?? "Este produto ainda não tem descrição."}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="font-semibold text-slate-900">Especificações</h2>
          <dl className="mt-2 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white text-sm">
            <div className="flex justify-between px-4 py-2">
              <dt className="text-slate-500">Categoria</dt>
              <dd className="font-medium text-slate-900">
                {produto.category?.name ?? "Sem categoria"}
              </dd>
            </div>
            <div className="flex justify-between px-4 py-2">
              <dt className="text-slate-500">Código</dt>
              <dd className="font-medium text-slate-900">#{produto.id}</dd>
            </div>
          </dl>
        </section>

        <ProdutoAcoes id={produto.id} nome={produto.name} preco={produto.price} />
      </div>
    </div>
  );
}

export default function ProdutoPage({ params }: ProdutoPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <Link href="/" className="text-sm text-blue-700 hover:underline">
        ← Voltar
      </Link>

      <Suspense
        fallback={<p className="mt-6 text-slate-500">Carregando produto...</p>}
      >
        <DetalheProduto params={params} />
      </Suspense>
    </div>
  );
}