import Link from "next/link";

const links = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/landing", label: "Sobre" },
  { href: "/login", label: "Entrar" },
];

export default function Footer() {
  return (
    <footer className="mt-12 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">Struct Gamer</p>
          <p className="mt-2 text-sm">
            Periféricos e eletrônicos para quem leva o jogo a sério.
          </p>
        </div>

        <nav className="flex flex-col gap-2 text-sm">
          <p className="font-semibold text-white">Navegação</p>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-lime-400">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-sm">
          <p className="font-semibold text-white">Contato</p>
          <p className="mt-2">contato@structgamer.com</p>
          <p>Brasília, DF</p>
        </div>
      </div>

      <div className="border-t border-slate-700 py-4 text-center text-xs">
        © {new Date().getFullYear()} Struct Gamer. Todos os direitos reservados.
      </div>
    </footer>
  );
}