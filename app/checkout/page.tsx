"use client";

import { useEffect, useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { useCart } from "../components/CartContext";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function Checkout() {
  const { itens, limpar, compraDireta, limparCompraDireta } = useCart();
  const [concluido, setConcluido] = useState(false);
// Ao sair da página, zera o estado para a próxima compra começar do zero
useEffect(() => {
  return () => setConcluido(false);
}, []);
  const itensCompra = compraDireta ? [compraDireta] : itens;
  const total = itensCompra.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  function finalizar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (compraDireta) {
      limparCompraDireta();
    } else {
      limpar();
    }
    setConcluido(true);
  }

  if (concluido) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Compra realizada! 🎉</h1>
        <p className="mt-2 text-slate-600">
          Obrigado por comprar na Struct Gamer.
        </p>
        <Button href="/" className="mt-6">
          Voltar à loja
        </Button>
      </div>
    );
  }

  if (itensCompra.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Nada para finalizar</h1>
        <p className="mt-2 text-slate-600">Seu carrinho está vazio.</p>
        <Button href="/" className="mt-6">
          Ver produtos
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900">Finalizar compra</h1>

      <section className="mt-6 rounded-xl border border-slate-200 bg-white p-4">
        <h2 className="font-semibold text-slate-900">Resumo do pedido</h2>

        <ul className="mt-3 flex flex-col gap-2 text-sm text-slate-700">
          {itensCompra.map((item) => (
            <li key={item.id} className="flex justify-between gap-4">
              <span>
                {item.quantidade}x {item.nome}
              </span>
              <span>{moeda(item.preco * item.quantidade)}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 border-t border-slate-200 pt-3 text-lg font-bold text-slate-900">
          Total: {moeda(total)}
        </p>
      </section>

      <form onSubmit={finalizar} className="mt-6 flex flex-col gap-4">
        <Input label="Nome completo" name="nome" required />
        <Input label="Endereço de entrega" name="endereco" required />

        <p className="text-sm text-slate-500">
          Simulação: nenhuma cobrança é feita.
        </p>

        <Button type="submit">Confirmar compra</Button>
      </form>
    </div>
  );
}