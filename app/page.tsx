import Link from "next/link";

function Produto(props: { nome: string; preco: number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <div className="h-32 rounded-lg bg-blue-200" />

      <p className="mt-3 text-slate-700">{props.nome}</p>

      <span className="mt-2 inline-block rounded-md bg-lime-400 px-2 py-1 text-sm font-bold text-slate-900">
        R$ {props.preco}
      </span>

      <button className="mt-4 block w-full rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800">
        Comprar
      </button>
    </div>
  );
}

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
      {/* Navbar provisória, só para ver o visual */}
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
            <Link
              href="/catalogo"
              className="rounded-lg bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
            >
              Ver catálogo
            </Link>
            <Link
              href="/catalogo"
              className="rounded-lg bg-lime-400 px-6 py-3 font-bold text-slate-900 hover:bg-lime-300"
            >
              Ofertas
            </Link>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Produtos em Destaque
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {produtos.map((produto) => (
              <Produto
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
