import { Router } from "express";
import { ClientService } from "../services/ClientService";
import { ClientController } from "../controllers/ClientController";

const router = Router();

const clientService = new ClientService();
const controller = new ClientController(clientService);

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;