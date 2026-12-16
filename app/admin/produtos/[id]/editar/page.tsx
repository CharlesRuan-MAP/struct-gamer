import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import ProductForm from "../../../../components/ProductForm";
import { updateProduct } from "@/app/admin/produtos/actions";

export const instant = false;

export default async function EditarProduto({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id: Number(id) } });

  if (!product) notFound();

  const categories = await prisma.category.findMany();

  return (
    <main className="p-6">
      <h1 className="mb-4 text-center text-2xl font-bold">Editar produto</h1>
      <ProductForm
        action={updateProduct.bind(null, product.id)}
        categories={categories}
        product={product}
      />
    </main>
  );
}