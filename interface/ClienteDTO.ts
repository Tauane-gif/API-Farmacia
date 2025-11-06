export interface ClienteDTO{
    idCliente? : number, 
    nome: string, 
    cpf: string, 
    idade: number, 
    dataNascimento: Date, 
    email:string, 
    telefone:string
    situacao?: boolean 
}