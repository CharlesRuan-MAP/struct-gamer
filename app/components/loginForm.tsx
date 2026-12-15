"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation"

import Input from "./Input";
import Button from "./Button";

export default function LoginForm() {

    const router = useRouter();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [error, setError] = useState("");
    
    
    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const resultado = await signIn("credentials", {
            email: email,
            password: senha,
            redirect: false
            
        });

        if (resultado.error){

            setError("E-mail ou senha incorretos");

        } 

        else {
            setError("");
            router.replace("/");
        }

    }

    return(

<div className="flex justify-center items-center min-h-screen">

    <form onSubmit={handleSubmit} className="w-full max-w-md gap-4 p-8 flex flex-col shadow-lg bg-white rounded-xl">
    
        <h1>Login</h1>
    
        <Input 
            label="E-mail"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail (e.target.value)}
        />

        <Input 
            label="Senha"
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha (e.target.value)}
         />  

        {error && <p className="text-red-600">{error}</p>}

        <Button type="submit" variant="primary">
            Entrar
        </Button> 

    </form>

</div>
   );
}

