# Plateia — Sistema de Gestão de Eventos

Interface web desenvolvida em **Angular 15** e **Tailwind CSS 3**, com identidade visual própria (**Design System Plateia**), para organização de eventos, controle de lotação em tempo real, inscrição de participantes e gerenciamento automático de lista de espera em integração direta com a [Eventos API](https://github.com/GabrielFuzaro/eventos-API).

---

## Funcionalidades

- **Interface Unificada Plateia:**
  - **Barra de Comando Superior:** navegação direta entre **Agenda de eventos** e **Minha conta**, selo de perfil para administradores, iniciais do usuário autenticado e gaveta responsiva para dispositivos móveis.
  - **Faixa de Indicadores (KPI Ledger Strip):** métricas dinâmicas em tempo real (*No recorte*, *Inscrições abertas*, *Em lista de espera*, *Encerrados* para `ADMIN` e *Vagas ofertadas*) filtráveis por período e categoria.
  - **Telas de Autenticação Editoriais:** layout dividido com painel ilustrativo de ocupação ao vivo e formulário limpo de acesso e cadastro.
- **Controle de Acesso RBAC e Segurança:**
  - `AuthGuard` valida a sessão via `/auth/me` e restringe rotas administrativas (`/eventos/:id/edicao`) ao perfil `ADMIN`, redirecionando usuários comuns para `/eventos`.
  - Tokens JWT mantidos exclusivamente em cookie `HttpOnly` (`withCredentials: true` via `AuthInterceptor`), sem armazenamento em `localStorage` ou `sessionStorage`.
- **Listagem Avançada, Ordenação e Exportação Excel:**
  - Tabela responsiva (colunas ordenáveis com `aria-sort` no desktop e blocos rotulados em telas menores), paginação **5 / 10 / 20 itens por página**, seletor de ocultação de colunas e **exportação para Excel** (`GET /eventos/excel`) respeitando os filtros ativos e as colunas visíveis.
- **Notificações Globais (`NotifierService` + `NotifierComponent`):**
  - Toasts flutuantes de `3s` no canto superior direito com pausa automática no hover/foco e contraste WCAG AA para `sucesso`, `erro`, `aviso` e `info`.
- **Minha Conta e Alteração de Senha (`/minha-conta`):**
  - Consulta dos dados da sessão, perfil de acesso e alteração segura de senha integrada ao endpoint `PUT /auth/alterar-senha`.
- **Detalhes em Formato Cartão-Ingresso, Inscrição e Localização:**
  - Painel de ocupação em tempo real com barra de progresso e canhoto lateral de vagas restantes, lista de espera automática com destaque para o primeiro da fila, exportação de participantes em Excel e **modal de rota integrado com Google Maps e Waze**.
- **Acessibilidade (WCAG AA):**
  - Foco gerenciado em modais e diálogos (`role="alertdialog"`), navegação por teclado (`Esc`), contraste validado e suporte a `prefers-reduced-motion`.

---

## Tecnologias

| Categoria | Tecnologia |
|---|---|
| Framework | Angular 15 (NgModule) |
| Linguagem | TypeScript 4.9 (`strict` + `strictTemplates`) |
| Estilização | Tailwind CSS 3 + Tokens Plateia (`tailwind.config.js`) |
| Tipografia | Space Grotesk (Display) + Plus Jakarta Sans (UI) |
| Formulários | Angular Reactive Forms |
| HTTP & Segurança | Angular HttpClient + Cookie `HttpOnly` (`withCredentials`) |
| Testes | Jasmine + Karma (`ChromeHeadless`) |
| CI/CD | GitHub Actions (build e testes automatizados) |

---

## Arquitetura e Organização

```mermaid
flowchart LR
    UI["Componentes Angular 15 (Shell Plateia)"] --> Guard["AuthGuard (Sessão / RBAC)"]
    UI --> Services["Camada de Serviços HTTP (Evento, Participante, ListaEspera, Categoria, Auth)"]
    UI --> Notifier["NotifierService (Toasts & erroBlob)"]
    Services --> Interceptor["AuthInterceptor (withCredentials + 401)"]
    Interceptor --> API["Eventos API (Spring Boot)"]
```

```text
src/
├── app/
│   ├── compartilhado/
│   │   ├── aviso/                     # Alerta inline acessível (sucesso, erro, aviso, info)
│   │   ├── modal-rota/                # Modal de localização e rota (Google Maps e Waze)
│   │   ├── notifier/                  # Container global de toasts flutuantes (3s, WCAG AA)
│   │   └── pagina-nao-encontrada/     # Tela 404 padronizada
│   ├── eventos/                       # Agenda, indicadores, filtros, ordenação, Excel e formulários
│   ├── detalhes-eventos/              # Cartão-ingresso de ocupação, Excel de inscritos e rota
│   ├── minha-conta/                   # Dados da sessão e formulário de alteração de senha
│   ├── participantes/                 # Inscrição, listagem paginada e lista de espera
│   ├── login/ & cadastro/             # Autenticação em layout editorial dividido
│   ├── guards/ & interceptors/        # Proteção de rotas e interceptor HttpOnly/401
│   ├── models/                        # Contratos TypeScript e paginação 5/10/20
│   └── services/                      # Serviços HTTP e NotifierService global
├── assets/
│   └── icons/                         # Ícones de GPS (Google Maps e Waze)
└── environments/                      # Configuração separada entre desenvolvimento e produção
```

---

## Configuração de Ambientes

As URLs da API ficam centralizadas em `src/environments/`:

- **Desenvolvimento (`src/environments/environment.ts`):** `http://localhost:8080`
- **Produção (`src/environments/environment.prod.ts`):** substituído automaticamente no build `production` via `fileReplacements` em `angular.json`.

---

## Como Executar e Validar

### Pré-requisitos
- Node.js 18+ e npm
- [Eventos API](https://github.com/GabrielFuzaro/eventos-API) e MySQL em execução localmente em `http://localhost:8080`

### Comandos

```bash
# Instalar dependências exatas do lockfile
npm ci

# Servidor de desenvolvimento (http://localhost:4200)
npm start

# Build de produção
npx ng build

# Testes unitários
npx ng test --watch=false --browsers=ChromeHeadless
```

---

## Autor

**Gabriel Fuzaro** — [GitHub](https://github.com/GabrielFuzaro)
