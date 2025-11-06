
import Cliente from "../model/Cliente.js";
import type { Request, Response } from "express";


class ClienteController extends Cliente {

    /**
     * Faz a chamada ao modelo para obter a lista de clientes e devolve ao cliente
     * 
     * @param req Requisição do cliente
     * @param res Resposta do servidor
     * @returns (200) Lista de todos os clientes
     * @returns (500) Erro na consulta
     */
     
    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            
            const listaClientes: Array<Cliente> | null = await Cliente.listarClientes();

            return res.status(200).json(listaClientes);
        } catch (error) {
            
            console.error(`Erro ao consultar modelo. ${error}`);

          
            return res.status(500).json({ mensagem: "Não foi possivel acessar a lista de clientes." });
        }
    }
   
    static async novo(req: Request, res: Response): Promise<Response> {
        try {
           
            const dadosRecebidosCliente = req.body;

            const respostaModelo = await Cliente.cadastrarCliente(dadosRecebidosCliente);

            
            if (respostaModelo) {
                
                return res.status(201).json({ mensagem: "Cliente cadastrado com sucesso." });
            } else {
                
                return res.status(400).json({ mensagem: "Erro ao cadastrar cliente." });
            }
        } catch (error) {
           
            return res.status(500).json({ mensagem: "Não foi possível inserir o cliente" });
        }
    }

    static async cliente(req: Request, res: Response): Promise<Response> {
        try {
            const idCliente: number = parseInt(req.params.idCliente as string); 

            if( isNaN(idCliente) ||idCliente<=0){
                return res.status(400). json({mensagem : "ID inálido."});
            }
          const respostaModelo =  await Cliente.listarClientes();

          return res.status(200). json(respostaModelo); 
        } catch (error) {
            console.error(`Erro ao acesso o modelo. ${error}`);
            return res.status(500).json ({mensagem: "Não foi possível recuperar o cliente"}); 
        }
    }
    
    

}

export default ClienteController;