import { Suspense } from "react";
import Button from "../components/Button";
import ProdutosDestaque from "../components/ProdutosDestaque";
import BotaoLogin from "../components/BotaoLogin";

const vantagens = [
  {
    icone: "🚚",
    titulo: "Frete grátis",
    texto: "Entrega rápida para todo o Brasil em compras selecionadas.",
  },
  {
    icone: "🔒",
    titulo: "Pagamento seguro",
    texto: "Seus dados protegidos em todas as etapas da compra.",
  },
  {
    icone: "🛡️",
    titulo: "Garantia",
    texto: "Produtos originais, com garantia e troca facilitada.",
  },
  {
    icone: "💬",
    titulo: "Suporte rápido",
    texto: "Atendimento para tirar dúvidas antes e depois da compra.",
  },
];

const passos = [
  { numero: "1", titulo: "Escolha", texto: "Navegue pelo catálogo e encontre o seu produto." },
  { numero: "2", titulo: "Entre na conta", texto: "Faça login para finalizar a compra com segurança." },
  { numero: "3", titulo: "Receba em casa", texto: "Acompanhe o pedido até a porta da sua casa." },
];




export default function Landing() {
  return (
    <div>
      {/* Topo (hero) */}
      <section className="bg-slate-950 bg-cover bg-center md:bg-right">

  <div
    className="bg-cover bg-left"
    style={{ backgroundImage: "url('/banner-sobre.png')" }}
  >
    <div className="mx-auto max-w-6xl px-6 py-1 md:py-44">

      <span className="font-mono font-bold text-lime-400">
        {"{Struct}"} Gamer
      </span>

      <h1 className="mt-4 max-w-lg text-4xl font-bold text-white md:text-5xl">
        Tecnologia de outro universo.
      </h1>

      <p className="mt-4 max-w-md text-lg text-slate-300">
        Nossa missão é levar desempenho, inovação e qualidade
        para o seu setup.
      </p>

      <div className="mt-8 mb-8 flex flex-wrap gap-3">
        <Button href="/catalogo" variant="primary">
          Explorar catálogo
        </Button>

        <BotaoLogin />
      </div>

    </div>
  </div>

</section>

      {/* Vantagens */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-900">
          Por que comprar na Struct Gamer
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vantagens.map((item) => (
            <div
              key={item.titulo}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <span className="text-3xl">{item.icone}</span>
              <h3 className="mt-3 font-semibold text-slate-900">{item.titulo}</h3>
              <p className="mt-1 text-sm text-slate-600">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="bg-sky-50">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <h2 className="text-2xl font-bold text-slate-900">Como funciona</h2>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {passos.map((passo) => (
              <div key={passo.numero} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-700 font-bold text-white">
                  {passo.numero}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{passo.titulo}</h3>
                  <p className="mt-1 text-sm text-slate-600">{passo.texto}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold text-slate-900">Mais procurados</h2>

        <Suspense
          fallback={<p className="mt-4 text-slate-500">Carregando produtos...</p>}
        >
          <ProdutosDestaque
            limite={3}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          />
        </Suspense>
      </section>

      {/* Chamada final */}
      <section className="bg-blue-700">
        <div className="mx-auto max-w-6xl px-6 py-12 text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            Pronto para montar o seu setup?
          </h2>
          <p className="mt-2 text-blue-100">
            Veja o catálogo completo ou entre na sua conta.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button href="/catalogo" variant="accent">
              Ver catálogo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}