"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BotaoVoltar from "@/components/BotaoVoltar";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/usuarios/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, senha }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        alert(data.error || 'Credenciais inválidas');
        return;
      }

      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify(data.user));
      
      alert("Login realizado com sucesso!");
      router.push("/");
    } catch (error) {
      alert("Erro ao fazer login!");
    }
  };

  return (
    <div className="page-container">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />
        <button type="submit">
          Entrar
        </button>
      </form>

      <p>
        Não tem conta?{" "}
        <a onClick={() => router.push("/cadastrar")} style={{ cursor: 'pointer', color: '#0066cc' }}>
          Cadastre-se
        </a>
      </p>

      <BotaoVoltar />
    </div>
  );
}
