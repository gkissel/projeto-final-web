# Projeto Web - E-commerce Microservices

Este repositório contém o código fonte do Trabalho Individual da disciplina de Programação Web (2025). O projeto consiste em uma aplicação de e-commerce baseada em microsserviços, utilizando tecnologias modernas do ecossistema JavaScript/TypeScript.

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido utilizando uma arquitetura Monorepo com **Turborepo** e as seguintes tecnologias:

### Frontend (`apps/front`)
- **Next.js 15**: Framework React com Server Components e Server Actions.
- **Tailwind CSS**: Estilização.
- **Shadcn/ui**: Componentes de UI reutilizáveis.
- **Lucide React**: Ícones.

### Backends (`apps/products-api` & `apps/cart-api`)
- **Hono**: Framework web ultrarrápido para as APIs.
- **Drizzle ORM**: ORM TypeScript para interação com o banco de dados.
- **PostgreSQL (ParadeDB)**: Banco de dados relacional com extensões para busca.
- **Zod**: Validação de esquemas.
- **Swagger/Scalar**: Documentação automática da API.
- **Better Auth**: Autenticação (integrada).

### Infraestrutura & Ferramentas
- **Docker & Docker Compose**: Orquestração de containers para os bancos de dados.
- **PNPM**: Gerenciador de pacotes.
- **Biome**: Linter e Formatter.
- **Kubb**: Geração de código cliente a partir de especificações OpenAPI.

## 🏗️ Arquitetura

O sistema é dividido em três aplicações principais:

1.  **Products API (`:3333`)**: Gerencia o catálogo de produtos, categorias e estoque.
2.  **Cart API (`:3334`)**: Gerencia o carrinho de compras dos usuários.
3.  **Frontend (`:3000`)**: Interface do usuário que consome as APIs.

## 📋 Pré-requisitos

Certifique-se de ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (v18 ou superior)
- [PNPM](https://pnpm.io/) (`npm install -g pnpm`)
- [Docker](https://www.docker.com/) e Docker Compose

## 🛠️ Instalação e Configuração

1.  **Clone o repositório:**

    ```bash
    git clone <url-do-repositorio>
    cd projeto-web
    ```

2.  **Instale as dependências:**

    ```bash
    pnpm install
    ```

3.  **Configurar Variáveis de Ambiente:**

    Crie um arquivo `.env` na raiz do projeto com o seguinte conteúdo (ajuste se necessário):

    ```env
    NODE_ENV=development
    BETTER_AUTH_SECRET=jBzRSAV5yWv8fwELOE7vD2ZOEHgfny80

    # Products API
    PRODUCTS_DATABASE_URL=postgresql://postgres:docker@localhost:5440/nest-clean
    PRODUCTS_PORT=3333
    PRODUCTS_API_URL=http://localhost:3333/

    # Cart API
    CART_DATABASE_URL=postgresql://postgres:docker@localhost:5441/nest-clean
    CART_PORT=3334
    CART_API_URL=http://localhost:3334/

    # Auth
    AUTH_API_URL=http://localhost:3333/api/auth/

    # Frontend
    FRONT_END_URL=http://localhost:3000
    NEXT_PUBLIC_PRODUCTS_API_URL=http://localhost:3333/
    NEXT_PUBLIC_CART_API_URL=http://localhost:3334/
    ```

4.  **Suba os bancos de dados:**

    ```bash
    docker-compose up -d
    ```
    Isso iniciará duas instâncias do PostgreSQL (uma para produtos na porta 5440 e outra para o carrinho na porta 5441).

5.  **Configure o Banco de Dados (Migrações e Seed):**

    Execute as migrações para criar as tabelas e popule o banco de produtos com dados iniciais:

    ```bash
    # Aplica migrações em ambos os serviços
    pnpm db:migrate

    # Popula o banco de produtos com dados de teste
    pnpm --filter products-api seed
    ```

    > **Nota:** Se encontrar problemas com as migrações, você pode rodar individualmente em cada pasta:
    > `cd apps/products-api && pnpm db:migrate`
    > `cd apps/cart-api && pnpm db:migrate`

## ▶️ Executando o Projeto

Para iniciar todas as aplicações (Frontend e APIs) em modo de desenvolvimento:

```bash
pnpm dev
```

Acesse:
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Products API Docs**: [http://localhost:3333/scalar](http://localhost:3333/scalar)
- **Cart API Docs**: [http://localhost:3334/scalar](http://localhost:3334/scalar)

## 🌟 Diferenciais e Requisitos Bônus

Este projeto implementa diversos recursos avançados visando qualidade de código, performance e segurança:

-   **TypeScript Strict**: Tipagem forte em todo o projeto (Frontend e Backend) com interfaces bem definidas e `strict` mode habilitado.
-   **Arquitetura em Camadas**: Código organizado com separação clara de responsabilidades (Repositories, Services, Controllers/Routes) e uso de Middlewares para autenticação e tratamento de erros.
-   **Documentação Automática (OpenAPI/Swagger)**: As APIs possuem documentação interativa gerada automaticamente via `@hono/zod-openapi` e exibida com Scalar.
-   **Framework Moderno (Next.js 16)**: Uso de Server Components, Server Actions e otimizações nativas (Image optimization, Font optimization) em comparação a soluções SPA tradicionais.
-   **Performance e UX**:
    -   Uso de `Suspense` e `Streaming` para carregamento progressivo da interface (Lazy Loading).
    -   Cache e Revalidação de dados com Next.js Cache API.
-   **Segurança**:
    -   Validação rigorosa de dados de entrada (Sanitização) com **Zod**.
    -   Autenticação robusta integrada.
-   **Infraestrutura com Docker Compose**: Ambiente de desenvolvimento containerizado para os bancos de dados, garantindo consistência.
-   **Integração Completa de Banco de Dados**: Uso de **Drizzle ORM** para queries tipadas, performáticas e seguras contra SQL Injection.

## 📂 Estrutura do Projeto

```
.
├── apps/
│   ├── cart-api/       # Microsserviço de Carrinho
│   ├── front/          # Aplicação Next.js (Frontend)
│   └── products-api/   # Microsserviço de Produtos
├── packages/
│   └── env/            # Variáveis de ambiente compartilhadas e tipadas
├── data/               # Dados persistidos do Docker (Postgres)
├── docker-compose.yaml # Configuração dos bancos de dados
└── package.json        # Scripts raiz do Turborepo
```

## 🔧 Comandos Úteis

- `pnpm dev`: Inicia todo o ambiente de desenvolvimento.
- `pnpm build`: Executa o build de todas as aplicações.
- `pnpm lint`: Verifica problemas de linting com Biome.
- `pnpm format`: Formata o código com Biome/Prettier.
- `pnpm db:generate`: Gera arquivos de migração do Drizzle (dentro de cada app).
- `pnpm db:migrate`: Aplica as migrações no banco de dados.
- `pnpm kubb`: Regenera os clientes API no frontend baseados no Swagger.

## 📝 Notas de Desenvolvimento

- **Correções Recentes**:
    - Corrigida a conexão do banco de dados do serviço de Carrinho (`cart-api`) que apontava incorretamente para o banco de produtos.
    - Ajustada a tipagem da coluna `user_id` na tabela `cart_items` para suportar IDs de texto.
    - Corrigido o filtro de categorias na API de produtos para ser *case-insensitive*.

---
Desenvolvido para a disciplina de Programação Web - 2025.
