import { ClientModel, Client } from "../models/Client";

export class ClientService {
  async getAll(): Promise<Client[]> {
    return ClientModel.find();
  }

  async getById(id: string): Promise<Client | null> {
    return ClientModel.findById(id);
  }

  async create(data: Pick<Client, "name" | "context">): Promise<Client> {
    const newClient = new ClientModel({
      name: data.name,
      context: data.context
    });
    return newClient.save();
  }

  async update(id: string, data: Partial<Pick<Client, "name" | "context">>): Promise<Client | null> {
    return ClientModel.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string): Promise<boolean> {
    const res = await ClientModel.findByIdAndDelete(id);
    return !!res;
  }
}