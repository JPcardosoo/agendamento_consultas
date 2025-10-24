import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { Medico } from "@/models/Medico";

export async function GET(request: Request) {
  await connectDB();
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  const query = userId ? { usuario: userId } : {};
  const medicos = await Medico.find(query);
  return NextResponse.json(medicos);
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const dados = await req.json();
    
    if (!dados.usuario) {
      return NextResponse.json({ erro: "Usuário não fornecido!" }, { status: 400 });
    }

    console.log('Tentando criar médico:', dados); // Log para debug

    const novo = await Medico.create(dados);
    
    console.log('Médico criado:', novo); // Log para debug
    
    return NextResponse.json(novo);
  } catch (error: any) {
    console.error('Erro ao criar médico:', error); // Log para debug
    return NextResponse.json({ 
      erro: error.message || "Erro ao criar médico" 
    }, { status: 500 });
  }
}
