# Regras de Desenvolvimento — Plateia (Eventos Front)

Front-end Angular para a plataforma **Plateia** de gestão de eventos: agenda com filtros e estatísticas, detalhes do evento com ocupação em tempo real, inscrição de participantes, lista de espera automática e gerenciamento de conta.
Consome a API Spring Boot do repositório `eventos-API` em `http://localhost:8080`.

---

## 1. Stack Tecnológica e Comandos do Terminal

- **Angular 15** (NgModule, **não** utilizar standalone components), TypeScript 4.9 (`strict` + `strictTemplates`), RxJS 7.
- **Tailwind CSS 3** com os tokens do **Design System Plateia** (`tailwind.config.js`, tema claro, `Plus Jakarta Sans` + `Space Grotesk`) e classes utilitárias semânticas em `src/styles.css`.
- **Formulários Reativos** (`FormGroup` / `FormControl` / `Validators`).

### Comandos Essenciais

```bash
npm ci                                             # Instalação limpa e reproduzível das dependências
npm start                                          # Servidor de desenvolvimento em http://localhost:4200
npx ng build                                       # Build de produção (obrigatório validar sem erros antes de commitar)
npx ng test --watch=false --browsers=ChromeHeadless # Bateria de testes unitários automatizados
```

---

## 2. Restrições Absolutas e Inegociáveis

1. **NUNCA USAR DOCKER:**
   - Este projeto não utiliza Docker, containers, Dockerfiles, docker-compose ou Nginx em container.
   - Não crie arquivos Docker nem sugira fluxos baseados em containerização. O deploy e a execução são diretos no Node.js / servidor HTTP nativo.
2. **NÃO REALIZAR GIT PUSH DIRETO:**
   - Nunca realize `git push` sem que o usuário aprove e peça explicitamente.
   - Trabalhe em branches limpas e faça commits atômicos com mensagens claras em português.

---

## 3. Estrutura do Projeto

```
src/app
├── compartilhado/    # AvisoComponent, ModalRotaComponent, NotifierComponent, PaginaNaoEncontradaComponent
├── models/           # Interfaces (Evento, Participante, ListaEspera, Page<T>, Categoria, Paginacao)
├── services/         # EventoService, ParticipanteService, ListaEsperaService, CategoriaService, AuthService, NotifierService
├── interceptors/     # AuthInterceptor (envia cookie HttpOnly withCredentials: true e trata HTTP 401)
├── guards/           # AuthGuard (valida a sessão com a API via /auth/me e aplica RBAC nas rotas)
├── eventos/          # Agenda, indicadores, filtros, formulários de cadastro e edição de eventos
├── detalhes-eventos/ # Cartão-ingresso de detalhes, ocupação, formulário de inscrição, fila de espera e testes
├── participantes/    # formularioParticipantes, lista-participantes, lista-espera
├── minha-conta/      # Alteração de senha e perfil do usuário logado
├── login/ cadastro/  # Telas de autenticação em layout editorial dividido
└── app-routing.module.ts
```

---

## 4. Regras Arquiteturais e de Código

- **Registro de Componentes:** Todo novo componente, diretiva ou pipe deve ser declarado em `src/app/app.module.ts`.
- **Camada de Serviços HTTP, Nomenclatura e Tipagem:**
  - Chamadas HTTP ocorrem **exclusivamente** nos services (`services/*.service.ts`), jamais diretamente nos componentes.
  - Cada service deve consumir `environment.apiUrl` (`src/environments/environment.ts`), declarar retorno explícito (`Observable<T>`) em todos os métodos HTTP e passar paginação com `{ params }` em vez de concatenar query strings manualmente.
  - Utilizar sempre os nomes padronizados (`AuthService.cadastrar(username, senha)`, `CategoriaService.listar()`, `EventoService.exportarExcel(filtros, colunasOcultas)` e `EventosComponent.alternarEstatisticas()`). Aliases antigos existem apenas como `@deprecated` para retrocompatibilidade e não devem ser usados em código novo.
- **Comunicação entre Componentes:**
  - Utilizar `@Input()` para dados e `@Output() EventEmitter` com o sufixo `Output` (ex.: `participanteCadastradoOutput`).
  - O componente pai deve recarregar os dados necessários ao receber eventos de atualização.
- **Ciclo de Atualização Reativa:**
  - Após qualquer ação que altere o estado (inscrição, exclusão, fila, alteração de capacidade), recarregue sempre evento, contagens e listas, pois a API recalcula status e promove automaticamente participantes da fila.
- **Notificações, Feedback e Erros de Blob (`NotifierService`):**
  - Utilizar o `NotifierService` (`sucesso()`, `erro()`, `aviso()`, `info()`) para notificações flutuantes (toasts acessíveis WCAG AA com live region, duração padrão de 3s e pausa no hover/foco).
  - Para endpoints de download com `responseType: 'blob'` (como exportação Excel), utilize `await this.notifier.erroBlob(erro, 'Mensagem padrão')` para extrair mensagens JSON (`Problema.titulo`) de forma centralizada.
  - **Não** criar timeouts manuais (`setTimeout`) com divs de toast ad-hoc nos componentes.
  - Utilizar `<app-aviso>` apenas para caixas de mensagem estáticas inline no fluxo da página.
- **Padrão de Paginação:**
  - Sempre utilizar as opções padronizadas `5 / 10 / 20` itens por página através da constante `OPCOES_TAMANHO_PAGINA` em `src/app/models/paginacao.ts`.
  - Utilizar o helper `calcularPaginasVisiveis(paginaAtual, totalPaginas)` para exibir controles de navegação limpos.
- **Diálogos de Confirmação e Foco:**
  - Ações destrutivas (excluir evento, remover participante, cancelar inscrição) usam diálogo acessível (`role="alertdialog"`, fechamento com `Esc`, foco inicial no Cancelar). **Nunca use `window.confirm`**.
  - Modais de cadastro devem mover automaticamente o foco para o primeiro campo ao abrir (ex.: `@ViewChild('campoNome')`).
- **Controle de Acesso na Interface e Rotas:**
  - Elementos restritos a administradores usam `*ngIf="authService.isAdmin()"`.
  - Rotas administrativas (como `eventos/:id/edicao` e `eventos/:id/edição`) devem declarar `data: { role: 'ADMIN' }` para bloqueio efetivo no `AuthGuard`.
- **Formatação e Padrão Linguístico:**
  - Nomes de variáveis, métodos, componentes e textos de interface em **português (pt-BR)**.
  - Textos em **sentence case** (apenas a primeira letra da frase em maiúscula), labels **sem dois-pontos** no final e botões iniciando por **verbo de ação** ("Cadastrar evento", "Salvar alterações", "Voltar para eventos").

---

## 5. Design System Plateia

- **Shell Unificado:**
  - **Barra de Comando Superior:** barra fixa em `bg-paper/95` com emblema geométrico SVG próprio da **Plateia**, links de navegação (`Agenda de eventos`, `Minha conta`), selo de perfil `Administrador` quando aplicável, avatar de iniciais do usuário e botão `Sair`.
  - **Telas de Autenticação (`/auth/login`, `/auth/cadastro`):** layout dividido com painel editorial `bg-brand-deep` (`#0B2921`) e cartão de login/cadastro limpo; sem barra de navegação superior.
- **Páginas Operacionais:**
  - **Agenda de Eventos:** faixa conectada de indicadores (*KPI Ledger Strip*) + barra única de filtros + tabela responsiva ordenável com paginação `5 / 10 / 20`.
  - **Detalhes do Evento:** cartão-ingresso perfurado (`rounded-ticket`) com metadados do evento à esquerda e canhoto lateral de ocupação (`% ocupado`, barra de progresso e contadores de vagas restantes e lista de espera) à direita.
- **Paleta e Tipografia:**
  - Superfícies: `canvas` (`#F7F7F5`), `paper` (`#FFFFFF`), `subtle` (`#EFEFEC`), `line` (`#E2E4DF`).
  - Textos: `ink` (`#111916`) e `muted` (`#55605B`).
  - Acentos: `brand` (`#0F6A53`), `brand-deep` (`#0B2921`), `brand-soft` (`#E6F3EF`) e `ochre` (`#B4690E`).
  - Fontes: `Space Grotesk` para títulos/indicadores (`font-display`) e `Plus Jakarta Sans` para interface (`font-sans`).

---

## 6. Autenticação, Segurança e Integração com a API

- **Token JWT em Cookie HttpOnly:**
  - O token `eventos_token` é gravado pela API como cookie `HttpOnly`. O front-end **não tem acesso** ao token e **nunca** deve armazená-lo em `localStorage` ou `sessionStorage`.
  - O `AuthInterceptor` envia automaticamente `withCredentials: true` para todas as requisições destinadas à API (`http://localhost:8080`).
- **Sessão do Usuário e RBAC:**
  - O `AuthService` mantém em memória apenas `{ username, role }`.
  - As rotas protegidas utilizam `canActivate: [AuthGuard]`, que consulta `GET /auth/me` para validar a sessão e confere `route?.data?.['role'] === 'ADMIN'` para rotas exclusivas de administração, redirecionando usuários comuns para `/eventos`.
  - Respostas HTTP 401 deslogam automaticamente o usuário e redirecionam para a tela de login.
- **Endpoints Específicos Integrados:**
  - `GET /eventos/indicadores` → Consumido por `EventoService.obterIndicadores()`.
  - `GET /eventos/excel` → Consumido por `EventoService.exportarExcel()`.
  - `PUT /auth/alterar-senha` → Consumido por `AuthService.alterarSenha()`.
  - `GET /categorias` → Consumido por `CategoriaService.listar()`.

---

## 7. Padrão de Commits e Testes

- **Suíte de Testes:** Cobre `AppComponent`, `NotifierService` (incluindo `erroBlob`), `NotifierComponent`, `AuthService` (incluindo `cadastrar`), `MinhaContaComponent`, `DetalhesEventosComponent`, `ListaParticipantesComponent`, `ParticipantesComponent` e helpers de paginação.
- Mensagens em **português (pt-BR)** no padrão Conventional Commits:
  - `feat:` Nova funcionalidade ou tela
  - `fix:` Correção de bug
  - `refactor:` Refatoração sem alteração de comportamento
  - `style:` Ajustes visuais ou de formatação
  - `test:` Criação ou manutenção de testes
  - `docs:` Alterações em documentação (`README.md`, `CLAUDE.md`, `GEMINI.md`)
  - `chore:` Configurações e dependências
