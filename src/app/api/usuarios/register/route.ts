import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongoose';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    const { nome, email, senha } = await request.json();
    
    await connectDB();

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: 'Email já cadastrado' }, { status: 400 });
    }

    // Create new user
    const user = await User.create({
      nome,
      email,
      senha, // In a real application, you should hash the password
    });

    return NextResponse.json({ 
      message: 'Usuário cadastrado com sucesso',
      user: {
        id: user._id,
        nome: user.nome,
        email: user.email
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao cadastrar usuário' }, { status: 500 });
  }
}