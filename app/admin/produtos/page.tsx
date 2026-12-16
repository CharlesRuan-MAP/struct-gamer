import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import DeleteButton from "@/app/components/DeleteButton";
import { deleteProduct } from "./actions";

export const instant = false;

export default async function ProdutosPage(){
    await requireAdmin();

    const products = await prisma.product.findMany({
        include : {category: true},
        orderBy: {id : "desc"},
    });


  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <Link
          href="/admin/produtos/novo"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-white"
        >
          Novo produto
        </Link>
      </div>
      {products.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-2">Nome</th>
                <th className="p-2">Categoria</th>
                <th className="p-2">Preço</th>
                <th className="p-2">Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.category?.name ?? "-"}</td>
                  <td className="p-2">
                    {p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </td>
                  <td className="p-2">
                    <Link href={`/admin/produtos/${p.id}/editar`} className="text-indigo-600 hover:underline">
                      Editar
                    </Link>
                    <DeleteButton action={deleteProduct.bind(null, p.id)} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}