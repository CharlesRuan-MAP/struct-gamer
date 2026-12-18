import { Suspense } from "react";
import Button from "./components/Button";
import Categorias from "./components/Categorias";
import ProdutosDestaque from "./components/ProdutosDestaque";

export default function Home() {
  return (
    <div>
      <section
        className="bg-slate-950 bg-cover bg-no-repeat bg-left md:[background-position:right_-200px]"
        style={{ backgroundImage: "url('/banner-natal.png')" }}
      >
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-28 md:bg-[position:100%_25%]">

          <span className="font-mono font-bold text-lime-400">
            NATAL {"{STRUCT}"} 2026
          </span>

          <h1 className="mt-4 max-w-md text-3xl font-bold text-white md:text-5xl">
            Seu setup merece um upgrade.
          </h1>

          <p className="mt-4 max-w-sm text-lg text-slate-300">
            Eleve sua experiência gamer neste Natal.
          </p>

          <div className="mt-6">
            <Button href="/catalogo" variant="accent">
              Conferir produtos
            </Button>
          </div>

        </div>
      </section>

      <div className="mx-auto max-w-6xl p-6">

        <Suspense
          fallback={<p>Carregando categorias...</p>}
        >
          <Categorias />
        </Suspense>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Produtos em Destaque
          </h2>

          <Suspense
            fallback={<p>Carregando produtos...</p>}
          >
            <ProdutosDestaque />
          </Suspense>
        </section>

      </div>
    </div>
  );
}