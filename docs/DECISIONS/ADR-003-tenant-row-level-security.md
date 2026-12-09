# ADR-003 — Isolamento inicial por organização com PostgreSQL RLS

- **Status:** Aceito para a fase MVP
- **Data:** 2026-12-09

## Contexto

A CIVLUMA mantém projetos de pesquisa e eventos de auditoria pertencentes a organizações diferentes. Filtrar apenas no código da API deixa a proteção dependente de cada consulta estar correta.

## Decisão

Aplicar Row-Level Security no PostgreSQL às tabelas `survey_projects` e `audit_events`.

- O JWT assinado contém o identificador da organização.
- A dependência de autenticação valida o identificador do token contra o registro do usuário.
- O SQLAlchemy grava `app.current_organization_id` com `set_config(..., true)`, limitado à transação.
- Um listener `after_begin` reaplica o contexto a cada transação da sessão, inclusive depois de commits.
- As políticas usam `USING` e `WITH CHECK` e as tabelas usam `FORCE ROW LEVEL SECURITY`.
- Docker Compose provisiona uma role de aplicação sem superuser. O container da API recebe a credencial da role de aplicação, não a senha administrativa do PostgreSQL.
- A atualização de ownership em bancos existentes é restrita às tabelas CIVLUMA conhecidas.

## Validação

CI executa testes em SQLite e PostgreSQL via Docker Compose com uma role de aplicação não-superuser. Os testes criam duas organizações, verificam que cada uma lista somente seus projetos e confirmam que uma sessão sem contexto não lê projetos nem eventos de auditoria.

## Limites e consequências

- A tabela `users` ainda não usa RLS porque o login inicial localiza a conta pelo e-mail antes de existir um contexto de organização. A consulta de autenticação e a validação do JWT continuam aplicando escopo na camada da aplicação.
- A role de aplicação ainda precisa de privilégio `CREATE` no schema para aplicar Alembic durante a inicialização. Produção deverá separar o papel de migração do papel de runtime.
- Toda nova tabela com dados por organização deve receber `organization_id`, política RLS, testes de isolamento e revisão de permissões.
- RLS não substitui autorização por função, revisão de segurança, backups, monitoramento ou revisão jurídica e metodológica.
