import { prisma } from "@/lib/prisma";

export default async function ProdutosPage(){
    const products = await prisma.product.findMany({
        include : {category: true},
        orderBy: {id : "desc"},
    });


  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Produtos</h1>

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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}