import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaLivroFiltro } from './lista-livro-filtro';

describe('ListaLivroFiltro', () => {
  let component: ListaLivroFiltro;
  let fixture: ComponentFixture<ListaLivroFiltro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaLivroFiltro],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaLivroFiltro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
