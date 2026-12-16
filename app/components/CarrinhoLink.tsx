"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export default function CarrinhoLink({ className = "" }: { className?: string }) {
  const { totalItens } = useCart();

  return (
    <Link
      href="/carrinho"
      aria-label={`Carrinho, ${totalItens} itens`}
      className={`relative inline-flex items-center ${className}`}
    >
      <span className="text-2xl">🛒</span>
      {totalItens > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-lime-400 px-1 text-xs font-bold text-slate-900">
          {totalItens}
        </span>
      )}
    </Link>
  );
}