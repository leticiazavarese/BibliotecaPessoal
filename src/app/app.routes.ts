import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { NaoEncontrado } from './components/nao-encontrado/nao-encontrado';
import { CadastroAutor } from './components/cadastro-autor/cadastro-autor';
import { CadastroLivro } from './components/cadastro-livro/cadastro-livro';
import { ListaLivro } from './components/lista-livro/lista-livro';
import { ListaLivroComFiltro } from './components/lista-livro-com-filtro/lista-livro-com-filtro';

export const routes: Routes = [
    {path:'', component:Home},
    {path:'autor/cadastro', component:CadastroAutor},
    {path:'autor/:id/editar', component:CadastroAutor},
    {path:'livros/cadastro', component:CadastroLivro},
    {path:'livros/:id/editar', component:CadastroLivro},
    {path:'livros/listalivro', component:ListaLivro},
    {path:'livros/lista-com-filtro', component:ListaLivroComFiltro},
    {path:'**', component:NaoEncontrado}
];
