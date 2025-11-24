# Frontend

Aplicação web desenvolvida com Next.js.

## Tecnologias

- **Framework**: [Next.js](https://nextjs.org/)
- **Estilização**: [Tailwind CSS](https://tailwindcss.com/)
- **Linguagem**: TypeScript
- **HTTP Client**: Ky
- **Geração de API Client**: Kubb

## Configuração

O frontend depende das APIs (`products-api` e `cart-api`) para funcionar corretamente. Certifique-se de que elas estejam rodando e que as variáveis de ambiente no `.env` da raiz estejam apontando para as URLs corretas.

## Comandos

### Desenvolvimento

```bash
pnpm dev
```
Inicia o servidor de desenvolvimento em [http://localhost:3000](http://localhost:3000).

### Build e Produção

```bash
pnpm build
pnpm start
```

### Geração de Clientes de API

Este projeto usa [Kubb](https://kubb.dev/) para gerar hooks e funções de API baseados na documentação Swagger dos backends.

```bash
pnpm kubb
```
Execute este comando sempre que houver alterações nas APIs para atualizar os tipos e clientes no frontend.

## Estrutura

- `src/app/`: Rotas e páginas (App Router).
- `src/components/`: Componentes React reutilizáveis.
- `src/lib/`: Utilitários e configurações.
- `src/gen/`: Código gerado automaticamente pelo Kubb (não edite manualmente).
