import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SimulacaoService {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/simulacoes'; // O nosso json-server

  constructor() {}

  //Calculando o risco:

  private calcularRisco(simulacao: any): string {
    let pontos = 0;

    // Tipo de Produto

    if (simulacao.tipoProduto === 'LCI' || simulacao.tipoProduto === 'LCA') {
      pontos += 1;
    } else {
      pontos += 2;
    }

    // Prazo
    if (simulacao.prazoMeses <= 12) {
      pontos += 1;
    } else if (simulacao.prazoMeses <= 36) {
      pontos += 2;
    } else {
      pontos += 3;
    }

    // Valor
    if (simulacao.valor <= 10000) {
      pontos += 1;
    } else if (simulacao.valor <= 100000) {
      pontos += 2;
    } else {
      pontos += 3;
    }

    // Resultado
    if (pontos <= 3) {
      return 'Baixo';
    } else if (pontos <= 6) {
      return 'Médio';
    } else {
      return 'Alto';
    }
  }

  simularInvestimento(simulacao: any): Observable<any> {
    const txJuros = 0.01;
    const valorFinalCalculado =
      simulacao.valor * Math.pow(1 + txJuros, simulacao.prazoMeses);

    // Montamos o objeto no formato exato que a API falsa espera receber e guardar

    const resultadoSimulacao = {
      clienteId: simulacao.clienteId,
      nome: simulacao.tipoProduto + ' CAIXA 2026',
      tipo: simulacao.tipoProduto,
      valorInvestido: simulacao.valor,
      valorFinal: Number(valorFinalCalculado).toFixed(2),
      prazo: simulacao.prazoMeses,
      dataSimulacao: new Date().toLocaleString('pt-BR'),
      risco: this.calcularRisco(simulacao),
    };

    console.log('Resultado Simulação');

    console.log(resultadoSimulacao);

    return this.http
      .post<any>(this.apiUrl, resultadoSimulacao)
      .pipe(delay(800));
  }

  buscarHistoricoPorId(clienteId: number): Observable<any[]> {
    // O json-server magicamente filtra os dados quando passamos ?clienteId=X na URL!
    return this.http.get<any[]>(`${this.apiUrl}?clienteId=${clienteId}`).pipe(
      delay(500), // Atraso proposital para vermos o spinner de carregamento
    );
  }
}
