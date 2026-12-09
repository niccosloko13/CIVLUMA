# Arquitetura

## Estratégia
Monólito modular inicialmente, com separação lógica entre frontend, API, ingestão e processamento estatístico. Evitar microserviços prematuros.

## Componentes
- `apps/web`: interface Next.js.
- `apps/api`: API FastAPI.
- PostgreSQL: dados transacionais.
- PostGIS: futura camada geoespacial.
- Object storage: documentos e exportações.
- Worker assíncrono: futuras importações e relatórios.

## Multi-tenancy
Todas as entidades pertencentes a clientes devem possuir `organization_id` direto ou herdado por relacionamento. Antes de liberar produção, implementar:
- autenticação;
- autorização por organização e função;
- RLS testada;
- segregação de storage;
- testes negativos entre tenants.

## Coleta offline
Aplicativo Android futuro:
- questionários versionados e assinados;
- SQLite criptografado;
- outbox local;
- IDs UUID gerados no dispositivo;
- endpoint de sync idempotente;
- confirmação do servidor;
- política de expurgo local;
- tratamento explícito de conflitos.

## API
Prefixo `/api/v1`. Contratos versionados e documentação OpenAPI.
