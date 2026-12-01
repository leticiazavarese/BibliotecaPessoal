import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LivrosService } from '../../Services/livros-service';
import { Livro } from '../../models/livro.model';
import { DbService } from '../../Services/db-service';
import Swal from 'sweetalert2';

@Component({
  imports: [RouterLink],
  selector: 'app-lista-livro',
  styleUrl: './lista-livro.css',
  templateUrl: './lista-livro.html',
})
export class ListaLivro {
  private router=inject(Router);
  private route=inject(ActivatedRoute);
  livroservice=inject(LivrosService);


  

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
        this.livroservice.removerItem(item.id!).then(() => {
          Swal.fire({ icon: 'success', title: 'Item excluido com sucesso' });
        });
      }
    });
  }
}
