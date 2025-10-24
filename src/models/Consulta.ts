import mongoose, { Schema, model, models } from "mongoose";

const ConsultaSchema = new Schema({
  paciente: { type: Schema.Types.ObjectId, ref: "Paciente", required: true },
  medico: { type: Schema.Types.ObjectId, ref: "Medico", required: true },
  usuario: { type: Schema.Types.ObjectId, ref: "User", required: true },
  data: { type: String, required: true },
  hora: { type: String, required: true },
  status: {
    type: String,
    enum: ["Agendada", "Confirmada", "Realizada", "Cancelada"],
    default: "Agendada",
  },
});

export const Consulta = models.Consulta || model("Consulta", ConsultaSchema);
