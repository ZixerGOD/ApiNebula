import { Request, Response } from "express";
import { ClientService } from "../services/ClientService";

export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  getAll = async (_req: Request, res: Response) => {
    const clients = await this.clientService.getAll();
    return res.json(clients);
  };

  getById = async (req: Request, res: Response) => {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: "Invalid client id" });
    const client = await this.clientService.getById(id);
    if (!client) return res.status(404).json({ message: "Client not found" });
    return res.json(client);
  };

  create = async (req: Request, res: Response) => {
    const { name, context } = req.body;
    if (!name || !context) return res.status(400).json({ message: "name and context are required" });
    const newClient = await this.clientService.create({ name, context });
    return res.status(201).json(newClient);
  };

  update = async (req: Request, res: Response) => {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: "Invalid client id" });
    const updated = await this.clientService.update(id, req.body);
    if (!updated) return res.status(404).json({ message: "Client not found" });
    return res.json(updated);
  };

  delete = async (req: Request, res: Response) => {
    const id = req.params.id;
    if (!id) return res.status(400).json({ message: "Invalid client id" });
    const ok = await this.clientService.delete(id);
    if (!ok) return res.status(404).json({ message: "Client not found" });
    return res.status(204).send();
  };
}