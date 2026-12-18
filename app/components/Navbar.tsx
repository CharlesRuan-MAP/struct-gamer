"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import CarrinhoLink from "./CarrinhoLink";

const links = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/landing", label: "Sobre" },
];

export default function Navbar() {
  const [aberto, setAberto] = useState(false);
  const { data: session, status } = useSession();
  const carregando = status === "loading";

  return (
    <header className="sticky top-0 z-50 bg-blue-700 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-bold">
          {"{Struct}"}  Gamer
        </Link>

        {/* Menu para telas médias e grandes */}
        <nav className="hidden items-center gap-6 text-sm md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </Link>
          ))}

          <CarrinhoLink />

          {!carregando &&
            (status === "authenticated" ? (
              <div className="flex items-center gap-4">
                <p>Olá, {session?.user?.name}!</p>

                {/* A visibilidade do link é só conveniência; páginas e actions validam no servidor. */}
                {session?.user?.role === "ADMIN" && (
                  <Link
                    href="/admin/produtos"
                    className="rounded-lg border border-lime-300 px-4 py-2 font-semibold text-white hover:bg-blue-600"
                  >
                    Painel Admin
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => signOut({ redirectTo: "/" })}
                  className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
                >
                  Sair
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="rounded-lg bg-lime-400 px-4 py-2 font-semibold text-slate-900 hover:bg-lime-300"
              >
                Entrar
              </Link>
            ))}
        </nav>

        {/* Carrinho e botão do menu no celular */}
        <div className="flex items-center gap-4 md:hidden">
          <CarrinhoLink />

          <button
            type="button"
            onClick={() => setAberto(!aberto)}
            aria-label="Abrir menu"
            aria-expanded={aberto}
            className="text-2xl"
          >
            {aberto ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Menu aberto no celular */}
      {aberto && (
        <nav className="flex flex-col gap-3 border-t border-blue-600 px-6 py-4 text-sm md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setAberto(false)}
            >
              {link.label}
            </Link>
          ))}

          {!carregando &&
            (status === "authenticated" ? (
              <div className="flex flex-col gap-3">
                <p>Olá, {session?.user?.name}!</p>

                {session?.user?.role === "ADMIN" && (
                  <Link
                    href="/admin/produtos"
                    onClick={() => setAberto(false)}
                    className="rounded-lg border border-lime-300 px-4 py-2 text-center font-semibold text-white hover:bg-blue-600"
                  >
                    Painel Admin
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setAberto(false);
                    signOut({ redirectTo: "/" });
                  }}
                  className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white"
                >
                  Sair
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setAberto(false)}
                className="rounded-lg bg-lime-400 px-4 py-2 text-center font-semibold text-slate-900"
              >
                Entrar
              </Link>
            ))}
        </nav>
      )}
    </header>
  );
}