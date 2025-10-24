import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  senha: {
    type: String,
    required: true,
  },
  consultas: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Consulta'
  }]
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;