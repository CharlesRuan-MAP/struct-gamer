import { Suspense } from "react";
import Button from "./components/Button";
import Categorias from "./components/Categorias";
import ProdutosDestaque from "./components/ProdutosDestaque";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <section className="rounded-xl border border-slate-200 bg-sky-50 p-6">
        <h1 className="text-2xl font-bold text-slate-900 md:text-4xl">
          Novidades da semana
        </h1>
        <p className="mt-2 text-lg text-slate-600">
          Produtos novos com frete grátis.
        </p>

        <div className="mt-4 flex gap-3">
          <Button href="/catalogo">Ver catálogo</Button>
          <Button href="/catalogo" variant="accent">
            Ofertas
          </Button>
        </div>
      </section>

      <Suspense
        fallback={<p className="mt-8 text-slate-500">Carregando categorias...</p>}
      >
        <Categorias />
      </Suspense>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Produtos em Destaque
        </h2>

        <Suspense
          fallback={<p className="mt-4 text-slate-500">Carregando produtos...</p>}
        >
          <ProdutosDestaque />
        </Suspense>
      </section>
    </div>
  );
}