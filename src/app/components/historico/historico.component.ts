import { Component, inject, signal } from '@angular/core';
import { SimulacaoService } from '../../core/simulacao.service';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CurrencyPipe } from '@angular/common';
// import { Chart } from 'chart.js';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-historico',
  imports: [ReactiveFormsModule, CommonModule, CurrencyPipe],
  templateUrl: './historico.component.html',
  styleUrl: './historico.component.css',
})
export class HistoricoComponent {
  private simulacaoService = inject(SimulacaoService);

  private fb = inject(FormBuilder);

  // Nova variável para guardar a instância do gráfico e poder destruí-la ao fazer nova busca
  graficoInstancia: any;

  arrayHistorico = signal<any[]>([]);

  isLoading = signal<boolean>(false);

  mensagemErro = signal<string>('');

  buscaRealizada = signal<boolean>(false);

  //Liga o formulário e valida o campo ID
  buscaForm: FormGroup = this.fb.group({
    clienteId: ['', [Validators.required, Validators.min(1)]],
  });

  buscarId() {
    if (this.buscaForm.valid) {
      // se tudo tiver válido no formulário faz isso:
      //Captura o id em uma variável e transforma em numero.
      const id = Number(this.buscaForm.value.clienteId);
      //Reseta os estados
      this.isLoading.set(true);
      this.mensagemErro.set('');
      this.buscaRealizada.set(true);

      //chama o serviço da API - GET:
      this.simulacaoService.buscarHistoricoPorId(id).subscribe({
        next: (dados) => {
          //Ordena o array por data mais recente:

          const dadosOrdenados = dados.sort((a, b) => {
            const dataA = new Date(a.dataSimulacao).getTime();
            const dataB = new Date(b.dataSimulacao).getTime();
            return dataB - dataA;
          });

          this.arrayHistorico.set(dadosOrdenados); //Guarda a lista (array, agora ordenados) recebida da API
          this.isLoading.set(false);
          // Chamamos o gráfico aqui!
          // Usamos o setTimeout para dar tempo de o Angular renderizar o HTML (o <canvas>)
          // antes de tentarmos desenhar nele.
          setTimeout(() => {
            this.montarGrafico(dadosOrdenados);
          }, 150);
        },
        error: (erro) => {
          this.mensagemErro.set(erro.message); //ta vindo do interceptor de erro.
          this.isLoading.set(false);
        },
      });
    }
  }

  // --- NOVA FUNÇÃO PARA O GRÁFICO ---
  montarGrafico(dadosOrdenados: any[]) {
    // 1. Destrói o gráfico anterior se ele existir (evita sobreposição ao buscar outro ID)
    if (this.graficoInstancia) {
      this.graficoInstancia.destroy();
    }

    // 2. Extraímos os textos para o eixo X (Datas) e os números para o eixo Y (Valores)
    const datasNoEixoX = dadosOrdenados.map((item) =>
      new Date(item.dataSimulacao).toLocaleDateString('pt-BR'),
    );
    const valoresNoEixoY = dadosOrdenados.map((item) => item.valorFinal);

    // 3. Pegamos o elemento HTML onde vamos desenhar
    const canvas = document.getElementById(
      'graficoSimulacoes',
    ) as HTMLCanvasElement;
    // RASTREADOR: Vai imprimir no console se achou a tela de pintura ou não
    console.log('Procurando o canvas no HTML...', canvas);
    if (!canvas) return;

    // 4. Criamos a magia visual
    this.graficoInstancia = new Chart(canvas, {
      type: 'bar', // Pode trocar para 'line' se preferir uma linha contínua
      data: {
        labels: datasNoEixoX,
        datasets: [
          {
            label: 'Valor Final Estimado (R$)',
            data: valoresNoEixoY,
            backgroundColor: '#0d6efd', // A cor verde de sucesso do Bootstrap
            borderRadius: 4, // Arredonda as pontas das barras
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false }, // Esconde a legenda para ficar mais limpo
        },
      },
    });
  }
}
