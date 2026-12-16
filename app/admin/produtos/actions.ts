"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function lerFormulario(formData : FormData){
    const name = String(formData.get("name") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim() || null;
    const imageUrl = String(formData.get("ImageUrl") ?? "").trim();
    const price = Number(formData.get("price"));
    const categoria = formData.get("CategoryId");
    const categoryId = categoria ? Number(categoria) : null;

    if (!name) throw new Error("O nome é obrigatório.");
    if (!imageUrl) throw new Error("A URL da imagem é obrigatória");
    if (!Number.isFinite(price) || price < 0) throw new Error("Preço Inválido");

    return {name, description, imageUrl, price, categoryId};
}

export async function createProduct(formData: FormData){
    const data = lerFormulario(formData);
    await prisma.product.create({ data });
    revalidatePath("/admin/produtos");
    redirect("/admin/produtos");
}