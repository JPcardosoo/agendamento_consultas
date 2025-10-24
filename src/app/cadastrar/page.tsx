"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import BotaoVoltar from "@/components/BotaoVoltar";

export default function CadastrarPage() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleCadastro = async (e: any) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/usuarios/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nome, email, senha }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        alert(data.error || 'Erro ao cadastrar usuário');
        return;
      }

      alert('Usuário cadastrado com sucesso!');
      router.push("/login");
    } catch (error) {
      alert('Erro ao cadastrar usuário');
    }
  };

  return (
    <div className="page-container">
      <h2>Cadastrar</h2>

      <form onSubmit={handleCadastro}>
        <input
          type="text"
          placeholder="Nome completo"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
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
          Criar conta
        </button>
      </form>

      <p>
        Já tem conta?{" "}
        <a onClick={() => router.push("/login")} style={{ cursor: 'pointer', color: '#0066cc' }}>
          Fazer login
        </a>
      </p>

      <BotaoVoltar />
    </div>
  );
}
