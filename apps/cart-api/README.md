# Cart API

API responsável pelo gerenciamento do carrinho de compras.

## Tecnologias

- **Framework**: [Hono](https://hono.dev/)
- **Database**: PostgreSQL
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Validation**: Zod
- **Documentation**: Scalar / Swagger

## Configuração

Certifique-se de que o arquivo `.env` na raiz do monorepo esteja configurado corretamente e que o banco de dados `postgres-sacola` esteja rodando (via Docker Compose na raiz).

## Comandos

### Desenvolvimento

```bash
pnpm dev
```
Inicia o servidor em modo watch.

### Banco de Dados

- **Gerar Migrações**: Cria arquivos SQL baseados nas mudanças do schema.
  ```bash
  pnpm db:generate
  ```
- **Rodar Migrações**: Aplica as migrações pendentes ao banco de dados.
  ```bash
  pnpm db:migrate
  ```

### Geração de Código

- **Swagger**: Gera a documentação OpenAPI.
  ```bash
  pnpm swagger
  ```
- **Kubb**: Gera clientes/tipos baseados no Swagger (se configurado).
  ```bash
  pnpm kubb
  ```

## Estrutura

- `src/server.ts`: Ponto de entrada da aplicação.
- `src/http/`: Rotas e handlers da API.
- `drizzle/`: Arquivos de migração do banco de dados.

