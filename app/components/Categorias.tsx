import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

const icones: Record<string, string> = {
  mouses: "🖱️",
  teclados: "⌨️",
  headsets: "🎧",
  monitores: "🖥️",
  cadeiras: "💺",
  acessórios: "🎮",
};

export default async function Categorias() {
  await connection();

  const categorias = await prisma.category.findMany({
    orderBy: { id: "asc" },
  });

  if (categorias.length === 0) {
    return null;
  }

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold text-slate-900">Categorias</h2>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categorias.map((categoria) => (
          <Link
            key={categoria.id}
            href={`/catalogo?categoria=${encodeURIComponent(categoria.name)}`}
            className="flex flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white p-4 text-slate-700 transition-colors hover:border-blue-700 hover:text-blue-700"
          >
            <span className="text-3xl">
              {icones[categoria.name.toLowerCase()] ?? "🎮"}
            </span>
            <span className="font-medium">{categoria.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}