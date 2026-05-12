# 🏦 Desafio Técnico: Painel de Simulação de Investimentos

Este projeto é uma aplicação Single Page Application (SPA) desenvolvida em **Angular 19**, construída para atender aos requisitos de um desafio técnico de simulação de investimentos. A aplicação permite realizar simulações de rentabilidade e consultar o histórico de transações, comunicando-se com uma API simulada.

## 🚀 Tecnologias e Arquitetura Utilizadas

O projeto foi desenvolvido adotando as melhores práticas e as APIs mais recentes do ecossistema Angular:

- **Angular 19:** Utilizando _Standalone Components_ (dispensando módulos tradicionais).
- **Signals:** Gerenciamento de estado local reativo e moderno (`signal`, `computed`).
- **Novo Control Flow:** Uso das diretivas `@if`, `@for` e `@empty` nativas do Angular para renderização de templates mais limpos.
- **Formulários Reativos (Reactive Forms):** Validações robustas e tipadas no lado do cliente.
- **Bootstrap 5:** Estilização responsiva e componentes de UI (via CDN).
- **JSON Server:** Mock de API REST para simular um backend completo (GET, POST).
- **Jasmine & Karma:** Testes unitários automatizados.

### ✨ Diferenciais Implementados (Bônus)

- **Interceptor HTTP Global:** Tratamento centralizado de erros de rede (HTTP 400, 422, 5xx) que intercepta falhas e repassa mensagens de negócio formatadas para os componentes.
- **Ordenação no Frontend:** O histórico de simulações é ordenado cronologicamente (da mais recente para a mais antiga) manipulando objetos `Date` diretamente no JavaScript.
- **UX/UI Aprimorada:** Feedbacks visuais como _spinners_ de carregamento (`isLoading`), desabilitação de botões durante requisições e mensagens de erro amigáveis.

---

#### ⚙️ Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão 18.13 ou superior)
- [Angular CLI](https://angular.io/cli) (versão 19+)

---

##### 🛠️ Como Executar o Projeto

**1. Clone o repositório e instale as dependências**

Abra o terminal e execute:

Bash
`npm install`

**2. Inicie a Fake API (JSON Server)**

O projeto precisa que o backend simulado esteja rodando para salvar e buscar os dados. Mantenha este terminal aberto.

`npm run api`

- A API ficará disponível em [http://localhost:3000]

**3. Inicie a Aplicação Angular**

Abra uma nova aba no terminal e execute:

`ng serve`

- A aplicação ficará disponível em [http://localhost:4200]

---

###### 🧪 Como Executar os Testes Unitários

- O projeto conta com testes unitários focados na regra de negócio (validação do formulário de simulação) e na comunicação HTTP (Mock do serviço de histórico).

- Para rodar a bateria de testes, execute no terminal:

Bash
`ng test`

- Uma janela do navegador será aberta com o Karma exibindo o relatório dos testes executados com sucesso.

---

👨‍💻 Autor 😛
**João Paulo Lima**
_Front-end Desenvolvedor Web_
