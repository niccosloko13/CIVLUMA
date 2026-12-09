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

## Persistência e migrações
- SQLAlchemy define o modelo de domínio.
- Alembic controla o histórico versionado do schema.
- A API aplica `alembic upgrade head` durante a inicialização.
- Bancos do MVP criados antes do Alembic só são adotados quando todas as tabelas e colunas esperadas correspondem ao modelo conhecido; divergências interrompem a inicialização para evitar perda silenciosa de dados.
- Mudanças de schema futuras devem incluir uma nova revisão Alembic e teste de upgrade/downgrade.

## Multi-tenancy e RLS
- `survey_projects` e `audit_events` possuem RLS PostgreSQL habilitada e forçada.
- O JWT assinado carrega a organização. A API valida a organização contra o usuário e configura `app.current_organization_id` como variável local à transação.
- Um listener do SQLAlchemy reaplica o contexto após cada novo início de transação, inclusive depois de commits.
- O Docker Compose provisiona uma role de aplicação sem superuser e não injeta a senha administrativa do PostgreSQL no container da API.
- A transferência de ownership em bancos existentes é limitada às tabelas CIVLUMA conhecidas.
- A tabela `users` ainda depende de consultas de autenticação escopadas pela aplicação; RLS nela e nas futuras tabelas tenant-owned continua pendente.
- A role de aplicação ainda tem CREATE no schema para executar Alembic na inicialização. Produção deverá separar role de migração e role de runtime.
- Toda nova tabela por organização deve receber `organization_id`, política RLS, testes negativos cross-tenant e revisão de autorização.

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
