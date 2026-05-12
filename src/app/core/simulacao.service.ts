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

    // Montamos o objeto no formato exato que a API falsa espera receber e guardar

    const resultadoSimulacao = {
      clienteId: simulacao.clienteId,
      produto: simulacao.tipoProduto + ' CAIXA 2026',
      valorInvestido: simulacao.valor,
      valorFinal: Number(valorFinalCalculado).toFixed(2),
      prazo: simulacao.prazoMeses,
      dataSimulacao: new Date().toLocaleString('pt-BR'),
    };

    console.log("Resultado Simulação");

    console.log(resultadoSimulacao);

    return this.http.post<any>(this.apiUrl, simulacao).pipe(delay(800));
  }
}
