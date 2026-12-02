import { Component, inject, signal } from '@angular/core';
import { LivrosService } from '../../Services/livros-service';
import { AutoresService } from '../../Services/autores-service';
import { Generolivros } from '../../models/genero-livro.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Livro } from '../../models/livro.model';
import Swal from 'sweetalert2';
import { PuiToastrService } from '@sunilsolankiji/perfectui/toastr';

@Component({
  imports: [RouterLink],
  selector: 'app-lista-livro-filtro',
  styleUrl: './lista-livro-filtro.css',
  templateUrl: './lista-livro-filtro.html',
})
export class ListaLivroFiltro {
  private router=inject(Router);
  private route=inject(ActivatedRoute);
  livrosService = inject(LivrosService);
  autoresService = inject(AutoresService);
  private toastr=inject(PuiToastrService);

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

  remover(item: Livro) {
      Swal.fire({
        icon: 'warning',
        title: 'Deseja remover ' + item.titulo + '?',
        text: 'Essa ação não pode ser desfeita!',
        showCancelButton: true,
        confirmButtonText: 'Remover',
        cancelButtonText: 'Cancelar'
      }).then(resultado => {
        if (resultado.isConfirmed) {
          this.livrosService.removerItem(item.id!).then(() => {
           this.toastr.success('Livro removido.', 'Sucesso!');
          }
      )}
      });
    }

    Livrolido=signal(1);

    marcarLeitura(){
      this.Livrolido.update(x=>x+1);
    }
}
