Desafio Técnico Front-end

Angular 19 — Painel de Simulação de Investimentos (MVP)

1. Contexto

A CAIXA está evoluindo sua experiência digital de investimentos. Seu desafio é construir uma interface web em Angular 19 que permita ao usuário simular investimentos e consultar o histórico de simulações consumindo uma API REST.

2. Objetivo

Entregar uma aplicação Angular 19 capaz de:

• Criar uma simulação (formulário → chamada à API → exibir resultado)

• Consultar histórico de simulações por cliente (lista/tabela)

• Desafio Técnico Front-end

Angular 19 — Painel de Simulação de Investimentos (MVP)

1. Contexto

A CAIXA está evoluindo sua experiência digital de investimentos. Seu desafio é construir uma interface web em Angular 19 que permita ao usuário simular investimentos e consultar o histórico de simulações consumindo uma API REST.

2. Objetivo

Entregar uma aplicação Angular 19 capaz de:

• Criar uma simulação (formulário → chamada à API → exibir resultado)

• Consultar histórico de simulações por cliente (lista/tabela)

• Aplicar validações, feedback de erro e organização mínima de código

• Incluir testes básicos

3. Prazo

O candidato tem 5 dias úteis para concluir e entregar a solução.

4. Stack obrigatória

• Angular 19 (Angular CLI)

• TypeScript

• HttpClient (consumo de API)

• Reactive Forms

• Standalone components (recomendado/padrão em projetos novos)

Requisitos de ambiente (recomendado): Node.js compatível com Angular 19 (ex.: 18.19.1+, 20.11.1+ ou 22.0.0+).

5. Integração com API (contrato)

A aplicação deve consumir a API do backend. Caso a API não esteja disponível, é permitido utilizar mock local (ex.: json-server, MSW ou interceptador), desde que documentado no README.

5.1 Endpoint — Criar simulação

POST /simulacoes

Request (exemplo):

{ 
  
  "clienteId": 123,
  "valor": 10000.00,
  "prazoMeses": 12,
  "tipoProduto": "CDB" }

Response (exemplo):

{ "produtoValidado":
  { "id": 1,
    "nome": "CDB Caixa 2026",
    "tipo": "CDB",
    "rentabilidade": 0.12,
    "risco": "Baixo" },

"resultadoSimulacao":
  { "valorFinal": 11200.00,
    "prazoMeses": 12 },
    "dataSimulacao": "2026-02-23T14:00:00Z" }

5.2 Endpoint — Histórico

GET /simulacoes?clienteId=123

Response (exemplo):

[
  { "id": 1, "clienteId": 123,
    "produto": "CDB Caixa 2026",
    "valorInvestido": 10000.00,
    "valorFinal": 11200.00, "prazoMeses": 12,
    "dataSimulacao": "2026-02-23T14:00:00Z" } ]

6. Funcionalidades obrigatórias (MVP)

6.1 Estrutura de telas / rotas

A aplicação deve conter no mínimo as rotas:

• /simular — Tela de simulação
• /historico — Tela com histórico de simulações
• (Opcional) / redireciona para /simular

6.2 Tela "Simular"

A tela deve conter um formulário (Reactive Forms) com os campos:

• clienteId (number)
• valor (number)
• prazoMeses (number)
• tipoProduto (select ou input com sugestões: CDB, LCI, LCA)
• Validações mínimas:
• clienteId obrigatório e > 0
• valor obrigatório e > 0
• prazoMeses obrigatório e > 0
• tipoProduto obrigatório

Ao enviar:

• Chamar POST /simulacoes
• Exibir um card/área de resultado com: produto validado (nome, tipo, risco, rentabilidade), valor final, prazo e data formatada
• Tratamento de erro (mínimo):
• HTTP 400: exibir mensagem "Dados inválidos"
• HTTP 422: exibir "Nenhum produto compatível para os parâmetros informados"
• Erro de rede/5xx: exibir "Serviço indisponível"

6.3 Tela "Histórico"

A tela deve:

• Permitir informar clienteId (input) ou reaproveitar cliente atual salvo
• Chamar GET /simulacoes?clienteId=... e exibir em lista/tabela
• Exibir colunas: produto, valor investido, valor final, prazo, data
• Extras simples recomendados:
• Ordenação por data (desc)
• Estados: loading e vazio (sem registros)

7. Requisitos de qualidade (Obrigatório)

7.1 Organização do projeto

• Sugestão de estrutura:
• core/ (serviços HTTP, interceptors, models, helpers)
• features/ (simular, historico)
• shared/ (componentes reutilizáveis)

7.2 UX básico

• Indicar carregamento em chamadas (spinner/skeleton)
• Evitar duplo envio (desabilitar botão durante submit)
• Mensagens claras de sucesso/erro

7.3 Recursos modernos (diferencial)

É permitido (e recomendado) utilizar recursos modernos do Angular 19, como control flow de template (@if, @for, @empty) e Signals, desde que mantenha a solução simples e bem documentada.

8. Testes (Obrigatório)

• Incluir no mínimo 2 testes automatizados. Sugestões:
Teste de componente da tela de simulação: validações e bloqueio de submit inválido
Teste de serviço HTTP (HttpTestingController): POST /simulacoes ou GET /simulacoes

9. Entrega

• Código
• README com: instalação, execução, URL da API (environment), execução de testes
• Scripts: npm install, ng serve, ng test
• (Opcional) prints das telas ou breve descrição

10. Bônus (opcional)

• Interceptor para tratamento global de erro e/ou logs
• Cache simples do histórico
• Componentização extra (card de resultado, tabela reutilizável)
• Angular Material (ou outra lib) com bom senso
• Gráfico simples do histórico

11. Critérios de avaliação

Essencial (aprovação):
• Projeto roda facilmente
• Simulação funciona e exibe resultado
• Histórico funciona
• Validações e tratamento de erro
• Código legível e organizado
• Testes mínimos

Diferenciais:

• Boa componentização e reutilização
• Tratamento global de erros
• Uso adequado de recursos modernos do AngularAplicar validações, feedback de erro e organização mínima de código
• Incluir testes básicos
