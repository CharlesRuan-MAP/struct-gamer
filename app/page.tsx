import Link from "next/link";
import Button from "./components/Button";
import ProductCard from "./components/ProductCard";

export default function Home() {
  const produtos = [
    { nome: "Mouse Gamer", preco: 150 },
    { nome: "Teclado Mecanico", preco: 200 },
    { nome: "Headset Gamer", preco: 300 },
    { nome: "Monitor Gamer", preco: 900 },
    { nome: "MousePad", preco: 80 },
    { nome: "Webcam", preco: 200 },
    { nome: "Cadeira Gamer", preco: 1200 },
  ];

  return (
    <div className="flex flex-col">
      <header className="flex items-center justify-between bg-blue-700 px-6 py-4 text-white">
        <span className="text-lg font-bold">Struct Gamer</span>
        <nav className="flex gap-4 text-sm">
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/login">Entrar</Link>
        </nav>
      </header>

      <main className="p-6">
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

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Produtos em Destaque
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {produtos.map((produto) => (
              <ProductCard
                key={produto.nome}
                nome={produto.nome}
                preco={produto.preco}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}