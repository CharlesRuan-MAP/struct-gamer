"use client";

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
  const { adicionar } = useCart();
  const router = useRouter();

  function comprar() {
    adicionar({ id, nome, preco });
    router.push("/carrinho");
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      {imagem ? (
        <img
          src={imagem}
          alt={nome}
          className="h-32 w-full rounded-lg object-cover"
        />
      ) : (
        <div className="h-32 rounded-lg bg-blue-200" />
      )}

      <p className="mt-3 text-slate-700">{nome}</p>

      <span className="mt-2 inline-block rounded-md bg-lime-400 px-2 py-1 text-sm font-bold text-slate-900">
        {preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
      </span>

      <Button type="button" onClick={comprar} className="mt-4 w-full py-2">
        Comprar
      </Button>
    </div>
  );
}