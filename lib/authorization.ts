import "server-only";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function isAdmin() {
    const session = await auth();

    if (!session?.user?.email) {
        return false;
    }

    const usuario = await prisma.user.findUnique({
        where: {
            email: session.user.email
        },
        select: {
            role: true
        }
    });

    return usuario?.role === "ADMIN";
}