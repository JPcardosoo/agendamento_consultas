import mongoose, { Schema, model, models } from "mongoose";

const MedicoSchema = new Schema({
  nome: { type: String, required: true },
  especialidade: { type: String, required: true },
  usuario: { type: Schema.Types.ObjectId, ref: "User", required: true },
});

export const Medico = models.Medico || model("Medico", MedicoSchema);
