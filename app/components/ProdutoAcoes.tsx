"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";
import { useCart } from "./CartContext";

type ProdutoAcoesProps = {
  id: number;
  nome: string;
  preco: number;
};

export default function ProdutoAcoes({ id, nome, preco }: ProdutoAcoesProps) {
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
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <Button type="button" onClick={comprar} className="sm:flex-1">
        Comprar
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={adicionarAoCarrinho}
        className="sm:flex-1"
      >
        {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
      </Button>
    </div>
  );
}