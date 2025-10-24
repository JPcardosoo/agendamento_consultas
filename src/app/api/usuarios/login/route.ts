import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongoose';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    const { email, senha } = await request.json();
    
    await connectDB();

    // Find user
    const user = await User.findOne({ email, senha }); // In a real application, you should compare hashed passwords
    if (!user) {
      return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 });
    }

    return NextResponse.json({ 
      message: 'Login realizado com sucesso',
      user: {
        id: user._id,
        nome: user.nome,
        email: user.email
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao fazer login' }, { status: 500 });
  }
}