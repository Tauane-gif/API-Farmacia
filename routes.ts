import {Router} from "express"; //Importa o módulo Router do express
import type { Request, Response  } from "express"; //Importa os módulos requisição
import ClienteController from "./src/controller/ClienteController.js";
import MedicamentoController from "./src/controller/MedicamentoController.js";

const router = Router (); 
router.get('/api', (req: Request, res: Response) => {
    res.status(200).json({ mensagem: ' Olá, seja bem-vindo!' });
});

/**
 * Endpoints (rotas) para Clientes
 */
// Retorna a lista com todos os clientes
router.get("/api/clientes", ClienteController.todos);
router.post("/api/clientes", ClienteController.novo);
router.get("/api/clientes/:idCliente", ClienteController.cliente);

export { router }; 