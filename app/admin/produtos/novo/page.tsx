import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import ProductForm from "@/app/components/ProductForm";
import { createProduct } from "../actions";

export const instant = false;

export default async function NovoProduto(){
    await requireAdmin();

    const categories = await prisma.category.findMany();

    return(
        <main className="p-6">
            <h1 className="mb=4 text-center text-2x1 font-bold">Novo Produto</h1>
            <ProductForm action ={createProduct} categories={categories} />
        </main>
    )
}