"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <div className="card">
        <h1>Agendamento de Consultas</h1>
        <p>Escolha uma das opções abaixo:</p>
        <div className="links">
          <Link href="/login" className="btn">
            Login
          </Link>
          <Link href="/cadastrar" className="btn">
            Cadastrar
          </Link>
          <Link href="/consultas" className="btn">
            Consultas
          </Link>
          <Link href="/pacientes" className="btn">
            Pacientes
          </Link>
          <Link href="/medicos" className="btn">
            Médicos
          </Link>
        </div>
      </div>
    </div>
  );
}
