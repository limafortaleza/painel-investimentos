import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimulacaoComponent } from './simulacao.component';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('SimulacaoComponent', () => {
  let component: SimulacaoComponent;
  //fixture é uma "casca" que o Angular cria em redor do componente e que lhe dá acesso ao HTML (o template) do componente durante o teste.
  let fixture: ComponentFixture<SimulacaoComponent>;


  //Lê-se "Antes de Cada". Como o nome diz, tudo o que está aqui dentro vai rodar antes de cada um dos testes (it) começar. Ele serve para limpar a casa e preparar o ambiente "limpo" para que um teste não interfira no outro.


  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimulacaoComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimulacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  //É o nosso primeiro teste real. Quando o componente acaba de ser criado, o formulário está vazio. Como nós colocámos Validators.required em todos os campos, a lógica manda que ele nasça inválido. A linha expect(...).toBeFalse() diz: "Eu espero que a validade deste formulário seja Falsa". Se for verdadeira, o teste chumba!

  it('deve iniciar com o formulário inválido (vazio)', () => {
    expect(component.simulacaoForm.valid).toBeFalse();
  });

  //.patchValue() é como se fosse um "fantasma" a digitar rapidamente os valores nos campos do formulário no ecrã. Depois de o fantasma preencher todos os campos com dados perfeitos, nós fazemos a afirmação final: "Agora sim, espero que o formulário seja válido (toBeTrue)".

  it('deve validar o formulário quando os dados são preenchidos...', () => {
    component.simulacaoForm.patchValue({
      clienteId: 123, valor: 10000, prazoMeses: 12, tipoProduto: 'CDB'
    });
    expect(component.simulacaoForm.valid).toBeTrue();
  });
});
