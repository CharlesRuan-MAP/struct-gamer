import { isAdmin } from "@/lib/authorization";
import { redirect } from "next/navigation";

export default async function AdminTeste() {

    if (!(await isAdmin())) {
        redirect("/");
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold">
                Bem vindo ao Painel administrativo
            </h1>
        </div>
    );
}