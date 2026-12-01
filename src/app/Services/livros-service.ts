import { computed, inject, Service, signal } from '@angular/core';
import { Livro } from '../models/livro.model';
import { DbService } from './db-service';
import { Generolivros } from '../models/genero-livro.model';

@Service()
export class LivrosService {

    private dbService=inject(DbService);
    private livrosSignal=signal<Livro[]>([]);
    livros=this.livrosSignal.asReadonly();
    public totalLivros=computed(()=>this.livrosSignal().length);

    addLivro(novoLivro:Livro){
        return this.dbService.livros.add(novoLivro).then(novoId=>{
            novoLivro.id=novoId;
            this.livrosSignal.update(itens=>[...itens, novoLivro]);
        });
    }

     constructor(){
    this.dbService.livros.toArray().then(livros=>{
      this.livrosSignal.set(livros);
    })
  }

    getItem(id:number){
    return this.dbService.livros.get(id);
  }

    atualizarItem(id:number, titulo:string, anoPublicacao:number, genero: Generolivros){
        return this.dbService.livros.update(id,{titulo:titulo, anoPublicacao:anoPublicacao, genero:genero},).then(()=>this.dbService.livros.toArray()).then(livros=>this.livrosSignal.set(livros));
    }

    removerItem(id:number){
    return this.dbService.livros.delete(id).then(()=>{
      this.livrosSignal.update(itens=>itens.filter(item=>item.id!==id))
    })
  }


}
