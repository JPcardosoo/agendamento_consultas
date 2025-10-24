"use client";
import { useEffect, useState } from "react";
import BotaoVoltar from "@/components/BotaoVoltar";

export default function ConsultasPage() {
  const [consultas, setConsultas] = useState<any[]>([]);
  const [pacientes, setPacientes] = useState<any[]>([]);
  const [medicos, setMedicos] = useState<any[]>([]);
  const [dados, setDados] = useState({
    paciente: "",
    medico: "",
    data: "",
    hora: "",
  });

  const carregar = async () => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      alert('Usuário não está logado!');
      return;
    }
    const user = JSON.parse(userStr);

    const [c, p, m] = await Promise.all([
      fetch(`/api/consultas?userId=${user.id}`).then((r) => r.json()),
      fetch(`/api/pacientes?userId=${user.id}`).then((r) => r.json()),
      fetch(`/api/medicos?userId=${user.id}`).then((r) => r.json()),
    ]);
    setConsultas(c);
    setPacientes(p);
    setMedicos(m);
  };

  const salvar = async (e: any) => {
    e.preventDefault();
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      alert('Usuário não está logado!');
      return;
    }
    const user = JSON.parse(userStr);

    await fetch("/api/consultas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...dados,
        usuario: user.id
      }),
    });
    setDados({ paciente: "", medico: "", data: "", hora: "" });
    carregar();
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div className="page-container">
      <h2>Agendamento de Consultas</h2>

      <form onSubmit={salvar}>
        <select
          value={dados.paciente}
          onChange={(e) => setDados({ ...dados, paciente: e.target.value })}
          required
        >
          <option value="">Selecione o Paciente</option>
          {pacientes.map((p) => (
            <option key={p._id} value={p._id}>
              {p.nome}
            </option>
          ))}
        </select>

        <select
          value={dados.medico}
          onChange={(e) => setDados({ ...dados, medico: e.target.value })}
          required
        >
          <option value="">Selecione o Médico</option>
          {medicos.map((m) => (
            <option key={m._id} value={m._id}>
              {m.nome}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={dados.data}
          onChange={(e) => setDados({ ...dados, data: e.target.value })}
          required
        />
        <input
          type="time"
          value={dados.hora}
          onChange={(e) => setDados({ ...dados, hora: e.target.value })}
          required
        />
        <button type="submit">Agendar</button>
      </form>

      <ul>
        {consultas.map((c) => (
          <li key={c._id}>
            <strong>{c.paciente?.nome}</strong> com{" "}
            <strong>{c.medico?.nome}</strong> em {c.data} às {c.hora} (
            {c.status})
          </li>
        ))}
      </ul>

      <BotaoVoltar />
    </div>
  );
}
