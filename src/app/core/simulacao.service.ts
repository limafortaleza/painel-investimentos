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

  simularInvestimento(simulacao: any): Observable<any> {
    const txJuros = 0.01;
    const valorFinalCalculado =
      simulacao.valor * Math.pow(1 + txJuros, simulacao.prazoMeses);

    //Calculando o risco:

    let pontos = 0;
    let risco:string='';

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
      risco='Baixo';
    } else if (pontos <= 6) {
      risco='Médio';
    } else {
      risco='Alto';
    }


    // Montamos o objeto no formato exato que a API falsa espera receber e guardar

    const resultadoSimulacao = {
      clienteId: simulacao.clienteId,
      nome: simulacao.tipoProduto + ' CAIXA 2026',
      tipo: simulacao.tipoProduto,
      valorInvestido: simulacao.valor,
      valorFinal: Number(valorFinalCalculado).toFixed(2),
      prazo: simulacao.prazoMeses,
      dataSimulacao: new Date().toLocaleString('pt-BR'),
      risco:risco,
    };

    console.log('Resultado Simulação');

    console.log(resultadoSimulacao);

    return this.http
      .post<any>(this.apiUrl, resultadoSimulacao)
      .pipe(delay(800));
  }
}
