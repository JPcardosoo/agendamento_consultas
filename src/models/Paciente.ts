import mongoose, { Schema, model, models } from "mongoose";

const PacienteSchema = new Schema({
  nome: { type: String, required: true },
  telefone: { type: String, required: true },
  usuario: { type: Schema.Types.ObjectId, ref: "User", required: true },
});

export const Paciente = models.Paciente || model("Paciente", PacienteSchema);
