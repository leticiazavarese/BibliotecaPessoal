import { Generolivros } from "./genero-livro.model";

export interface Livro{
    id?:number;
    titulo:string;
    genero:Generolivros;
    anoPublicacao:number;
    autorId:number;
}