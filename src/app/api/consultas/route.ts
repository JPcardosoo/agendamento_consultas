import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { Consulta } from "@/models/Consulta";

export async function GET(request: Request) {
  await connectDB();
  
  // Get user ID from query params
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  
  const query = userId ? { usuario: userId } : {};
  const consultas = await Consulta.find(query).populate("paciente medico");
  return NextResponse.json(consultas);
}

export async function POST(req: Request) {
  await connectDB();
  const dados = await req.json();

  if (!dados.usuario) {
    return NextResponse.json({ erro: "Usuário não fornecido!" }, { status: 400 });
  }

  // Verificar se já existe consulta no mesmo horário para o médico
  const conflito = await Consulta.findOne({
    medico: dados.medico,
    data: dados.data,
    hora: dados.hora,
  });

  if (conflito) {
    return NextResponse.json({ erro: "Horário já ocupado!" }, { status: 400 });
  }

  const nova = await Consulta.create(dados);
  const consultaPopulada = await Consulta.findById(nova._id).populate("paciente medico");
  return NextResponse.json(consultaPopulada);
}
