import { Schema, model, Document } from "mongoose";

export interface Client extends Document {
  name: string;
  context: string;
  created_at: Date;
}

const ClientSchema = new Schema<Client>({
  name: { type: String, required: true },
  context: { type: String, required: true },
  created_at: { type: Date, default: Date.now }
});

export const ClientModel = model<Client>("Client", ClientSchema);