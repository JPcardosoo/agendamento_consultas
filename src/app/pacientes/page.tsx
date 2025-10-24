"use client";
import { useEffect, useState } from "react";
import BotaoVoltar from "@/components/BotaoVoltar";

export default function PacientesPage() {
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");

  const carregar = async () => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      alert('Usuário não está logado!');
      return;
    }
    const user = JSON.parse(userStr);
    const res = await fetch(`/api/pacientes?userId=${user.id}`);
    setPacientes(await res.json());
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
      const response = await fetch("/api/pacientes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          nome, 
          telefone,
          usuario: user.id 
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.erro || 'Erro ao salvar paciente');
        return;
      }

      setNome("");
      setTelefone("");
      alert('Paciente salvo com sucesso!');
      carregar();
    } catch (error) {
      console.error('Erro ao salvar paciente:', error);
      alert('Erro ao salvar paciente. Verifique o console para mais detalhes.');
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="page-container">
      <h2>Cadastro de Pacientes</h2>
      <form onSubmit={salvar}>
        <input
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Nome do paciente"
          required
        />
        <input
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          placeholder="Telefone"
          required
        />
        <button type="submit">Salvar</button>
      </form>

      <ul>
        {pacientes.map((p) => (
          <li key={p._id}>
            {p.nome} - {p.telefone}
          </li>
        ))}
      </ul>

      <BotaoVoltar />
    </div>
  );
}
