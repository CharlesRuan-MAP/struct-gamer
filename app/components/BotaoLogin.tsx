"use client";

import { useSession } from "next-auth/react";
import Button from "./Button";

export default function BotaoLogin({ className = "" }: {
  className?: string;
}) {
  const { status } = useSession();

  return (
    <>
      {status === "unauthenticated" && (
        <Button variant="primary" href="/login" className={className}>
          Entrar
        </Button>
      )}
    </>
  );
}