"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  id: number;
  nome: string;
  preco: number;
  quantidade: number;
};

type CartContextType = {
  itens: CartItem[];
  totalItens: number;
  total: number;
  adicionar: (produto: Omit<CartItem, "quantidade">) => void;
  remover: (id: number) => void;
  alterarQuantidade: (id: number, quantidade: number) => void;
  limpar: () => void;
  compraDireta: CartItem | null;
  comprarAgora: (produto: Omit<CartItem, "quantidade">) => void;
  limparCompraDireta: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [itens, setItens] = useState<CartItem[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [compraDireta, setCompraDireta] = useState<CartItem | null>(null);

  // Lê o carrinho salvo quando a página abre
  useEffect(() => {
    try {
      const salvo = localStorage.getItem("carrinho");
      if (salvo) setItens(JSON.parse(salvo));
    } catch {
      // se o conteúdo salvo estiver quebrado, começa vazio
    }
    setCarregado(true);
  }, []);

  // Salva a cada mudança, só depois de ter lido
  useEffect(() => {
    if (carregado) {
      localStorage.setItem("carrinho", JSON.stringify(itens));
    }
  }, [itens, carregado]);

  function adicionar(produto: Omit<CartItem, "quantidade">) {
    setItens((atual) => {
      const existente = atual.find((item) => item.id === produto.id);
      if (existente) {
        return atual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...atual, { ...produto, quantidade: 1 }];
    });
  }

  function remover(id: number) {
    setItens((atual) => atual.filter((item) => item.id !== id));
  }

  function alterarQuantidade(id: number, quantidade: number) {
    if (quantidade < 1) return;
    setItens((atual) =>
      atual.map((item) => (item.id === id ? { ...item, quantidade } : item))
    );
  }

  function limpar() {
    setItens([]);
  }

  function comprarAgora(produto: Omit<CartItem, "quantidade">) {
    setCompraDireta({ ...produto, quantidade: 1 });
  }

  function limparCompraDireta() {
    setCompraDireta(null);
  }

  const totalItens = itens.reduce((soma, item) => soma + item.quantidade, 0);
  const total = itens.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0
  );

  return (
    <CartContext.Provider
      value={{
        itens,
        totalItens,
        total,
        adicionar,
        remover,
        alterarQuantidade,
        limpar,
        compraDireta,
        comprarAgora,
        limparCompraDireta,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const contexto = useContext(CartContext);
  if (!contexto) {
    throw new Error("useCart precisa estar dentro de um CartProvider");
  }
  return contexto;
}