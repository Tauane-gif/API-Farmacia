import type { ClienteDTO } from "../interface/ClienteDTO.js";
import { DatabaseModel } from "./DatabaseModel.js";

const database = new DatabaseModel().pool; // I


class Cliente {

    
    private idCliente: number= 0;
    private nome: string;
    private cpf: string;
    private dataNascimento: Date; 
    private telefone: string;
    private email: string; 

    /**
     * Construtor da classe Cliente
     * @param _nome Nome do cliente
     * @param _cpf CPF do cliente
     * @param _telefone Telefone do cliente
     * @param _dataNascimemto Data nascimento do Cliente
     * @param _email Email do Cliente
     */
    constructor(
        _nome: string,
        _cpf: string,
        _telefone: string,
        _dataNascimento: Date, 
        _email:string

    ) {
        this.nome = _nome;
        this.cpf = _cpf;
        this.telefone = _telefone;
        this.dataNascimento = _dataNascimento
        this.email = _email
    }

    /**
     * Retorna o ID do cliente
     * @returns ID do cliente
     */
    public getIdCliente(): number {
        return this.idCliente;
    }

    /**
     * Atribui um ID ao cliente
     * @param idCliente novo ID
     */
    public setIdCliente(idCliente: number): void {
        this.idCliente = idCliente;
    }

    /**
     * Retorna o nome do cliente
     * @returns Nome do cliente
     */
    public getNome(): string {
        return this.nome;
    }

    /**
     * Atribui um nome ao cliente
     * @param nome novo nome do cliente
     */
    public setNome(nome: string): void {
        this.nome = nome;
    }

    /**
     * Retorna o CPF do cliente
     * @returns CPF do cliente
     */
    public getCpf(): string {
        return this.cpf;
    }

    /**
     * Atribui um CPF ao cliente
     * @param cpf novo CPF do cliente
     */
    public setCpf(cpf: string): void {
        this.cpf = cpf;
    }

    /**
     * Retorna o telefone do cliente
     * @returns Telefone do cliente
     */
    public getTelefone(): string {
        return this.telefone;
    }

    /**
     * Atribui um telefone ao cliente
     * @param telefone novo telefone do cliente
     */
    public setTelefone(telefone: string): void {
        this.telefone = telefone;
    }
    /**
     * Retorna a Data de nascimento do cliente
     * @returns Data nascimento do cliente
     */
    public getdataNascimento(): Date {
        return this.dataNascimento;
    }

    /**
     * Atribui a Data de nascimeto ao cliente
     * @param dataNascimento nova Data de nascimento do cliente
     */
    public setdataNascimento(dataNascimento: Date): void {
        this.dataNascimento = dataNascimento;
    }
    /**
     * Retorna o email do cliente
     * @returns email do cliente
     */
    public getEmail(): string {
        return this.email;
    }

    /**
     * Atribui o email ao cliente
     * @param email novo email do  cliente
     */
    public setEmail(Email: string): void {
        this.email = Email;
    }

    /**
     * Retorna os clientes cadastrados no banco de dados
     * @returns Lista com clientes cadastrados
     * @returns valor nulo em caso de erro na consulta
     */
    static async listarClientes(): Promise<Array<Cliente> | null> {
        try {
            // Cria uma lista vazia que irá armazenar os objetos do tipo Cliente
            let listaDeClientes: Array<Cliente> = [];

            // Define a consulta SQL que irá buscar todos os registros da tabela 'clientes'
            const querySelectClientes = `SELECT * FROM clientes;`;

            // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectClientes);

            // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((clienteBD) => {
                // Cria um novo objeto Cliente usando os dados da linha atual (nome, cpf, telefone)
                const novoCliente: Cliente = new Cliente(
                    clienteBD.nome,
                    clienteBD.cpf,
                    clienteBD.telefone,
                    clienteBD.dataNascimento,
                    clienteBD.email
                );

                // Define o ID do cliente usando o valor retornado do banco
                novoCliente.setIdCliente(clienteBD.id_cliente);

                // Adiciona o novo cliente à lista de clientes
                listaDeClientes.push(novoCliente);
            });

            // Retorna a lista completa de clientes
            return listaDeClientes;
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
    }

    static async cadastrarCliente(cliente: ClienteDTO): Promise<boolean> {
        try {
            
            const queryInsertCliente = `INSERT INTO clientes (nome, cpf, telefone,dataNascimento,email)
                                VALUES
                                ($1, $2, $3)
                                RETURNING id_cliente;`;

            
            const respostaBD = await database.query(queryInsertCliente, [
                cliente.nome.toUpperCase(), 
                cliente.cpf,             
                cliente.telefone,
                cliente.email,
                cliente.dataNascimento        
            ]);

            if (respostaBD.rows.length > 0) {
              
                console.info(`Cliente cadastrado com sucesso. ID: ${respostaBD.rows[0].id_cliente}`);

               
                return true;
            }

          
            return false;
        } catch (error) {
         
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            return false;
        }
    }
}

export default Cliente;