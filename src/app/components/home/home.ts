import { RouterLink } from '@angular/router';
import { AutoresService } from '../../Services/autores-service';
import { Component, inject } from '@angular/core';
import { Autor } from '../../models/item.model';
import Swal from 'sweetalert2';
import { PuiToastrService } from '@sunilsolankiji/perfectui/toastr';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  autoresService=inject(AutoresService);
  private toastr=inject(PuiToastrService);

  TituloSistema='Biblioteca pessoal de livros';

  async remover(item:Autor){
    const resultadoDelete =   await this.autoresService.remover2(item.id!)
    
    if (resultadoDelete) {
      this.toastr.success('Autor removido.', 'Sucesso!');
    }
    else {
      this.toastr.error('Não foi possível excluir o autor.', 'Erro!');
    }
    
  }

}
