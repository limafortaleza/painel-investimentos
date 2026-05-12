import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { SimulacaoService } from '../../core/simulacao.service';
import { CommonModule } from '@angular/common';
import { CurrencyPipe } from '@angular/common';


@Component({
  selector: 'app-simulacao',
  imports: [ReactiveFormsModule, CommonModule,CurrencyPipe],
  templateUrl: './simulacao.component.html',
  styleUrl: './simulacao.component.css',
})
export class SimulacaoComponent {
  //injeta a dependencia do formulário:

  private fb = inject(FormBuilder);
  private simulacaoService = inject(SimulacaoService);

  // --- SIGNALS (Estado da tela) ---
  // Signals substituem variáveis normais (ex: isLoading = false). Eles notificam o HTML automaticamente.
  isLoading = signal<boolean>(false);
  resultadoSimulacao = signal<any | null>(null);
  mensagemErro = signal<string>('');

  // Criação do grupo de formulário com os campos e validações
  simulacaoForm: FormGroup = this.fb.group({
    clienteId: ['', [Validators.required, Validators.min(1)]],
    valor: ['', [Validators.required, Validators.min(1)]],
    prazoMeses: ['', [Validators.required, Validators.min(1)]],
    tipoProduto: ['', [Validators.required]],
  });

  //Quando o botão do formulário é clicado.

  submitForm() {
    if (this.simulacaoForm.valid) {
      console.log('criou o objeto abaixo:');
      console.log(this.simulacaoForm.value); // retorna um objeto com as propriedades do formulário

      // // 1. Limpa erros antigos e ativa o loading
      // this.mensagemErro.set(''); //vai setar a signal de mensagens de erro para vazio.
      // this.isLoading.set(false); //fala que não está mais carregando pq o formulário já está válido.
      // this.resultadoSimulacao.set(null);

      // 2. Chama o serviço
      //vai se inscrever no observable da service.
      this.simulacaoService
        .simularInvestimento(this.simulacaoForm.value)
        .subscribe({
          next: (res) => {
            this.resultadoSimulacao.set(res);
            this.isLoading.set(false);
            this.simulacaoForm.reset();
            console.log('Simulação realizada com sucesso!', res);
            alert('Simulação realizada com sucesso!');
          },
          error: (err) => {
            this.isLoading.set(false);
            this.mensagemErro.set(
              'Ocorreu um erro ao comunicar com o servidor. Verifique se a API está disponível e tente novamente mais tarde.',
            );
            alert(err);
          },
        });
    } else {
      this.simulacaoForm.markAllAsTouched();
    }
  }
}
