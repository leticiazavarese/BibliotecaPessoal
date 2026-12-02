import { Component, inject } from '@angular/core';
import { AutoresService } from '../../Services/autores-service';
import { LivrosService } from '../../Services/livros-service';
import { Generolivros } from '../../models/genero-livro.model';

@Component({
  selector: 'app-lista-livro-com-filtro',
  templateUrl: './lista-livro-com-filtro.html',
})
export class ListaLivroComFiltro {
  livrosService = inject(LivrosService);
  autoresService = inject(AutoresService);

  generos = Object.values(Generolivros);
  autorSelecionado = '';
  anoSelecionado = '';
  generoSelecionado = '';

  anosPublicacao() {
    return Array.from(
      new Set(this.livrosService.livros().map(livro => livro.anoPublicacao)),
    ).sort((a, b) => b - a);
  }

  livrosFiltrados() {
    return this.livrosService.livros().filter(livro =>
      (!this.autorSelecionado || livro.autorId === Number(this.autorSelecionado)) &&
      (!this.anoSelecionado || livro.anoPublicacao === Number(this.anoSelecionado)) &&
      (!this.generoSelecionado || livro.genero === this.generoSelecionado),
    );
  }

  nomeAutor(autorId: number) {
    return this.autoresService.autores().find(autor => autor.id === autorId)?.nome
      ?? 'Autor não encontrado';
  }

  alterarAutor(event: Event) {
    this.autorSelecionado = (event.target as HTMLSelectElement).value;
  }

  alterarAno(event: Event) {
    this.anoSelecionado = (event.target as HTMLSelectElement).value;
  }

  alterarGenero(event: Event) {
    this.generoSelecionado = (event.target as HTMLSelectElement).value;
  }
}
