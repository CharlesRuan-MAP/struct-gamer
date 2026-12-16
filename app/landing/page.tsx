import Button from "../components/Button";
import ProductCard from "../components/ProductCard";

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

const destaques = [
  { nome: "Mouse Gamer", preco: 150 },
  { nome: "Teclado Mecanico", preco: 200 },
  { nome: "Headset Gamer", preco: 300 },
];

export default function Landing() {
  return (
    <div>
      {/* Topo (hero) */}
      <section className="bg-sky-50">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <span className="inline-block rounded-md bg-lime-400 px-3 py-1 text-sm font-bold text-slate-900">
            Struct Gamer
          </span>
          <h1 className="mt-4 max-w-2xl text-3xl font-bold text-slate-900 md:text-5xl">
            Monte o setup que o seu jogo merece
          </h1>
          <p className="mt-4 max-w-xl text-lg text-slate-600">
            Periféricos e eletrônicos gamer com preço justo, entrega rápida e
            garantia em todos os produtos.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/catalogo">Ver catálogo</Button>
            <Button href="/login" variant="outline">
              Entrar
            </Button>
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

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destaques.map((produto) => (
            <ProductCard
              key={produto.nome}
              nome={produto.nome}
              preco={produto.preco}
            />
          ))}
        </div>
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
            <Button
              href="/login"
              className="border border-white bg-transparent hover:bg-blue-800"
            >
              Entrar
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}