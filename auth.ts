import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "./lib/prisma";
import bcrypt from "bcryptjs";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        const email = credentials.email;
        const password = credentials.password;

        if (typeof email !== "string" || typeof password !== "string") {
          return null;
        }

        const busca = await prisma.user.findUnique({
          where: {
            email: email,
          },
        });

        if (busca === null) {
          return null;
        }

        const compSenha = await bcrypt.compare(password, busca.passwordHash);

        if (compSenha === false) {
          return null;
        }

        const usuario = {
          id: String(busca.id),
          name: busca.name,
          email: busca.email,
          role: busca.role,
        };

        return usuario;
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      session.user.role = token.role;

      return session;
    },
  },
});
