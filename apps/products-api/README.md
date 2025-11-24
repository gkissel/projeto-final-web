# Products API

API responsável pelo catálogo de produtos e autenticação de usuários.

## Tecnologias

- **Framework**: [Hono](https://hono.dev/)
- **Database**: PostgreSQL
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Auth**: [Better Auth](https://www.better-auth.com/)
- **Validation**: Zod

## Configuração

Certifique-se de que o arquivo `.env` na raiz do monorepo esteja configurado corretamente e que o banco de dados `postgres-produtos` esteja rodando.

## Comandos

### Desenvolvimento

```bash
pnpm dev
```
Inicia o servidor em modo watch na porta definida (padrão 3333).

### Banco de Dados

- **Gerar Migrações**:
  ```bash
  pnpm db:generate
  ```
- **Rodar Migrações**:
  ```bash
  pnpm db:migrate
  ```
- **Popular Banco (Seed)**:
  ```bash
  pnpm db:seed
  ```
  Isso populará o banco com dados iniciais (produtos, usuários de teste, etc).

### Documentação

- **Swagger**: Gera o arquivo `swagger.json`.
  ```bash
  pnpm swagger
  ```

## Estrutura

- `src/server.ts`: Configuração do servidor Hono.
- `src/http/`: Definição das rotas.
- `src/seed.ts`: Script de população do banco.
- `drizzle/`: Migrações.

