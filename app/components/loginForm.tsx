"use client";

import { useState } from "react";

import Input from "./Input";
import Button from "./Button";

export default function LoginForm() {

    return(

<div className="flex justify-center items-center min-h-screen">

    <div className="w-full max-w-md gap-4 p-8 flex flex-col shadow-lg bg-white rounded-xl">
    
        <h1>Login</h1>
    
        <Input 
            label="E-mail"
            type="email"
            placeholder="Digite seu e-mail"
        />

        <Input 
            label="Senha"
            type="password"
         placeholder="Digite sua senha"
         />  

        <Button variant="primary">
            Entrar
        </Button> 

    </div>

</div>
   );
}

