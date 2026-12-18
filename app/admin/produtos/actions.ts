"use server";

import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

//Tratamento dos dados
function lerFormulario(formData : FormData){
    const name = String(formData.get("name") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim() || null;
    const imageUrl = String(formData.get("imageUrl") ?? "").trim();
    const price = Number(formData.get("price"));
    const categoria = formData.get("categoryId");
    const categoryId = categoria ? Number(categoria) : null;

    if (!name) throw new Error("O nome é obrigatório.");
    if (!Number.isFinite(price) || price < 0) throw new Error("Preço Inválido");

    return {name, description, imageUrl, price, categoryId};
}

//Cria o produto
export async function createProduct(formData: FormData){
    await requireAdmin();

    const data = lerFormulario(formData);
    await prisma.product.create({ data });
    revalidatePath("/admin/produtos");
    redirect("/admin/produtos");
}

//Edita o produto(igual a criar porém passa o o ID de um produto ja existente)
export async function updateProduct(id: number, formData: FormData){
    await requireAdmin();

    const data = lerFormulario(formData);
    await prisma.product.update({ where: {id}, data});
    revalidatePath("/admin/produtos");
    redirect("/admin/produtos");
}

//Deleta o produto
export async function deleteProduct(id: number) {
    await requireAdmin();

    await prisma.product.delete({where: { id } });
    revalidatePath("/admin/produtos");
}