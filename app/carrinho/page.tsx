"use client";

import Link from "next/link";
import Button from "../components/Button";
import { useCart } from "../components/CartContext";

function moeda(valor: number) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function Carrinho() {
  const { itens, total, remover, alterarQuantidade, limpar, limparCompraDireta } = useCart();

  if (itens.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Seu carrinho está vazio</h1>
        <p className="mt-2 text-slate-600">Adicione produtos para vê-los aqui.</p>
        <Button href="/" className="mt-6">
          Ver produtos
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-2xl font-bold text-slate-900">Carrinho</h1>

      <ul className="mt-6 flex flex-col gap-4">
        {itens.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
          >
            <div>
              <p className="font-semibold text-slate-900">{item.nome}</p>
              <p className="text-sm text-slate-600">{moeda(item.preco)}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => alterarQuantidade(item.id, item.quantidade - 1)}
                className="h-8 w-8 rounded-lg border border-slate-300 text-lg"
                aria-label="Diminuir quantidade"
              >
                -
              </button>
              <span className="w-6 text-center">{item.quantidade}</span>
              <button
                type="button"
                onClick={() => alterarQuantidade(item.id, item.quantidade + 1)}
                className="h-8 w-8 rounded-lg border border-slate-300 text-lg"
                aria-label="Aumentar quantidade"
              >
                +
              </button>
            </div>

            <p className="font-semibold text-slate-900">
              {moeda(item.preco * item.quantidade)}
            </p>

            <button
              type="button"
              onClick={() => remover(item.id)}
              className="text-sm text-red-600 hover:underline"
            >
              Remover
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <p className="text-xl font-bold text-slate-900">Total: {moeda(total)}</p>

        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={limpar}>
            Esvaziar
          </Button>
        <Link
  href="/checkout"
  onClick={limparCompraDireta}
  className="rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
>
  Finalizar compra
</Link>
        </div>
      </div>
    </div>
  );
}