"use client";
import { useEffect, useState } from "react";
import BotaoVoltar from "@/components/BotaoVoltar";

export default function MedicosPage() {
  const [medicos, setMedicos] = useState<any[]>([]);
  const [nome, setNome] = useState("");
  const [especialidade, setEspecialidade] = useState("");

  const carregar = async () => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      alert('Usuário não está logado!');
      return;
    }
    const user = JSON.parse(userStr);
    const res = await fetch(`/api/medicos?userId=${user.id}`);
    setMedicos(await res.json());
  };

  const salvar = async (e: any) => {
    e.preventDefault();
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      alert('Usuário não está logado!');
      return;
    }
    const user = JSON.parse(userStr);
    
    try {
      const response = await fetch("/api/medicos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          nome, 
          especialidade,
          usuario: user.id 
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.erro || 'Erro ao salvar médico');
        return;
      }

      setNome("");
      setEspecialidade("");
      alert('Médico salvo com sucesso!');
      carregar();
    } catch (error) {
      console.error('Erro ao salvar médico:', error);
      alert('Erro ao salvar médico. Verifique o console para mais detalhes.');
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="page-container">
      <h2>Cadastro de Médicos</h2>
      <form onSubmit={salvar}>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome do médico"
          required
        />
        <input
          value={especialidade}
          onChange={(e) => setEspecialidade(e.target.value)}
          placeholder="Especialidade"
          required
        />
        <button type="submit">Salvar</button>
      </form>

      <ul>
        {medicos.map((m) => (
          <li key={m._id}>
            {m.nome} - {m.especialidade}
          </li>
        ))}
      </ul>

      <BotaoVoltar />
    </div>
  );
}
