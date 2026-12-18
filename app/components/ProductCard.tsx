"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Button from "./Button";
import { useCart } from "./CartContext";

type ProductCardProps = {
  id: number;
  nome: string;
  preco: number;
  imagem?: string;
};

export default function ProductCard({ id, nome, preco, imagem }: ProductCardProps) {
  const { adicionar, comprarAgora } = useCart();
  const router = useRouter();
  const [adicionado, setAdicionado] = useState(false);

  function adicionarAoCarrinho() {
    adicionar({ id, nome, preco });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1500);
  }

  function comprar() {
    comprarAgora({ id, nome, preco });
    router.push("/checkout");
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <Link href={`/produto/${id}`} className="block">
        {imagem ? (
          <img
            src={imagem}
            alt={nome}
            className="h-32 w-full rounded-lg object-cover"
          />
        ) : (
          <div className="h-32 rounded-lg bg-blue-200" />
        )}
      </Link>

      <Link
        href={`/produto/${id}`}
        className="mt-3 block text-slate-700 hover:text-blue-700 hover:underline"
      >
        {nome}
      </Link>

      <span className="mt-2 inline-block rounded-md bg-lime-400 px-2 py-1 text-sm font-bold text-slate-900">
        {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </span>

      <div className="mt-4 flex flex-col gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={adicionarAoCarrinho}
          className="w-full py-2"
        >
          {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
        </Button>
        <Button type="button" onClick={comprar} className="w-full py-2">
          Comprar
        </Button>
      </div>
    </div>
  );
}