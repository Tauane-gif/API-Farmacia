import type { Pool } from "pg";
import { DatabaseModel } from "./DatabaseModel.js";
import type { MedicamentosDTO } from "../interface/MedicamentosDTO.js";

const database = new DatabaseModel().pool;

class Medicamento {

    private idMedicamento: number = 0;
    private nome: string;
    private fabricante: string;
    private principioAtivo: string;
    private dataValidade: Date;
    private preco: number


    constructor(
        _nome: string,
        _fabricante: string,
        _principioAtivo: string, 
        _dataValidade: Date, 
        _preco:number
    ) {
        this.nome = _nome;
        this.fabricante = _fabricante;
        this.principioAtivo = _principioAtivo;
        this.dataValidade = _dataValidade;
        this.preco = _preco 
    }

    
    public getIdMedicamento(): number {
        return this.idMedicamento;
    }

 
    public setIdMedicamento(idMedicamento: number): void {
        this.idMedicamento = idMedicamento;
    }

    
    public getnome(): string {
        return this.nome;
    }

    
    public setnome(nome: string): void {
        this.nome = nome;
    }

    
    public getfabricante(): string {
        return this.fabricante;
    }

    
    public setfabricante(fabricante: string): void {
        this.fabricante = fabricante;
    }

    
    public getprincipioAtivo(): string {
        return this.principioAtivo;
    }

    
    public setprincipioAtivo(principioAtivo: string): void {
        this.principioAtivo = principioAtivo;
    }
    
    public getdataValidade(): Date {
        return this.dataValidade;
    }

    public setdataValidade(dataValidade: Date): void {
        this.dataValidade = dataValidade;
    }

    public getpreco(): number {
        return this.preco;
    }

    public setpreco(preco: number): void {
        this.preco = preco;
    }



 static async cadastrarMedicamento( Medicamentos: MedicamentosDTO): Promise<boolean> {
        try {
            
            const queryInsertMedicamento = `INSERT INTO medicamento (nome, fabricante, principioAtrivo,dataValidade, preco)
                                VALUES
                                ($1, $2, $3)
                                RETURNING id_medicamento;`;

            
            const respostaBD = await database.query(queryInsertMedicamento, [
                Medicamentos.nome.toUpperCase(), 
                Medicamentos.fabricante,
                Medicamentos.principioAtivo,
                Medicamentos.dataValidade,
                Medicamentos.preco        
            ]);      

           
            if (respostaBD.rows.length > 0) {
              
                console.info(`Medicamento cadastrado com sucesso. ID: ${respostaBD.rows[0].id_Medicamento}`);

               
                return true;
            }

          
            return false;
        } catch (error) {
         
            console.error(`Erro na consulta ao medicamentos. ${error}`);

            return false;
        }
    }

    static async listarMedicametos(): Promise<Array<Medicamento> | null> {
        try {
           
            let listaDeMedicamentos: Array<Medicamento> = [];

            
            const querySelectMedicamento = `SELECT * FROM Medicamento;`;

            
            const respostaBD = await database.query(querySelectMedicamento);

            
            respostaBD.rows.forEach((MedicamentosBD: any) => {
               
                const novoMedicamento: Medicamento = new Medicamento(
                   MedicamentosBD.nome,
                   MedicamentosBD.fabricante,
                   MedicamentosBD.principioAtivo, 
                   MedicamentosBD.dataValidade,
                   MedicamentosBD.preco
                );

       
                novoMedicamento.setIdMedicamento(MedicamentosBD.id_Medicamento);

                listaDeMedicamentos.push(novoMedicamento);
            });
        
           
            return listaDeMedicamentos;
        } catch (error) {
           
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            return null;
        }
    }
  }
  


export default Medicamento;