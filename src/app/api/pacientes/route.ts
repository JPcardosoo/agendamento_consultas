import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { Paciente } from "@/models/Paciente";

export async function GET(request: Request) {
  await connectDB();
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  const query = userId ? { usuario: userId } : {};
  const pacientes = await Paciente.find(query);
  return NextResponse.json(pacientes);
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const dados = await req.json();
    
    if (!dados.usuario) {
      return NextResponse.json({ erro: "Usuário não fornecido!" }, { status: 400 });
    }

    console.log('Tentando criar paciente:', dados); // Log para debug

    const novo = await Paciente.create(dados);
    
    console.log('Paciente criado:', novo); // Log para debug
    
    return NextResponse.json(novo);
  } catch (error: any) {
    console.error('Erro ao criar paciente:', error); // Log para debug
    return NextResponse.json({ 
      erro: error.message || "Erro ao criar paciente" 
    }, { status: 500 });
  }
}
