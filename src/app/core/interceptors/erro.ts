import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((erro: HttpErrorResponse) => {
      let mensagemFormatada = 'Ocorreu um erro desconhecido.';

      // Verifica se é um erro de conexão (Servidor fora do ar, falha de rede)
      if (erro.status === 0 || erro.status >= 500) {
        mensagemFormatada = 'Serviço indisponível';
      }
      // Tratamento específico exigido pelo desafio
      else if (erro.status === 400) {
        mensagemFormatada = 'Dados inválidos';
      } else if (erro.status === 422) {
        mensagemFormatada =
          'Nenhum produto compatível para os parâmetros informados';
      } else {
        // Fallback para outros erros (ex: 404, 401)
        mensagemFormatada = `Erro ${erro.status}: ${erro.message}`;
      }

      // Log para o desenvolvedor
      console.error(`🚨 [Interceptador de Erro] HTTP ${erro.status}:`, erro);

      // Lançamos um novo erro para o componente (.subscribe) receber,
      // mas agora com a mensagem exata que o desafio pediu.
      return throwError(() => new Error(mensagemFormatada));
    }),
  );
};
