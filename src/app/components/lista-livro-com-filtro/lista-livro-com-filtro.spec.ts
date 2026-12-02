import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { AutoresService } from '../../Services/autores-service';
import { LivrosService } from '../../Services/livros-service';
import { Generolivros } from '../../models/genero-livro.model';
import { ListaLivroComFiltro } from './lista-livro-com-filtro';

describe('ListaLivroComFiltro', () => {
  let component: ListaLivroComFiltro;
  let fixture: ComponentFixture<ListaLivroComFiltro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaLivroComFiltro],
      providers: [
        {
          provide: LivrosService,
          useValue: {
            livros: signal([
              { id: 1, titulo: 'Livro 1', genero: Generolivros.ROMANCE, anoPublicacao: 2020, autorId: 1 },
              { id: 2, titulo: 'Livro 2', genero: Generolivros.ACAO, anoPublicacao: 2020, autorId: 2 },
              { id: 3, titulo: 'Livro 3', genero: Generolivros.ROMANCE, anoPublicacao: 2021, autorId: 1 },
            ]),
          },
        },
        {
          provide: AutoresService,
          useValue: { autores: signal([{ id: 1, nome: 'Autor 1' }, { id: 2, nome: 'Autor 2' }]) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaLivroComFiltro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('filtra livros por autor, ano e gênero, inclusive combinados', () => {
    component.autorSelecionado = '1';
    expect(component.livrosFiltrados().map(livro => livro.id)).toEqual([1, 3]);

    component.autorSelecionado = '';
    component.anoSelecionado = '2020';
    expect(component.livrosFiltrados().map(livro => livro.id)).toEqual([1, 2]);

    component.anoSelecionado = '';
    component.generoSelecionado = Generolivros.ROMANCE;
    expect(component.livrosFiltrados().map(livro => livro.id)).toEqual([1, 3]);

    component.autorSelecionado = '1';
    component.anoSelecionado = '2020';
    expect(component.livrosFiltrados().map(livro => livro.id)).toEqual([1]);
  });
});
