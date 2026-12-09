# CIVLUMA — handoff de continuidade

## Repositório
- GitHub: https://github.com/niccosloko13/CIVLUMA
- Branch principal: `main`
- Versão do MVP: `0.2.1`

## Estado atual
- Código-fonte do MVP publicado no repositório oficial.
- API FastAPI com SQLAlchemy, autenticação Argon2/JWT e bootstrap administrativo por ambiente.
- Dashboard, catálogo de cinco fontes públicas e CRUD inicial de projetos de pesquisa.
- Frontend Next.js com identidade visual CIVLUMA e fluxos de login/cadastro de projetos.
- Docker Compose com PostgreSQL, provisionamento de role de aplicação não-superuser e API.
- Migrations iniciais versionadas com Alembic; adoção de banco legado exige correspondência de tabelas e colunas.
- RLS PostgreSQL habilitada e forçada em `survey_projects` e `audit_events`.
- Contexto de organização é aplicado por transação a partir do JWT e reaplicado após commits.
- A senha administrativa do PostgreSQL não é enviada ao container da API.
- CI testa SQLite, PostgreSQL via Docker Compose, role sem superuser e isolamento cross-tenant.
- Workflow `Web checks`: ESLint e build de produção do Next.js aprovados.

## Limites conhecidos
- O repositório ainda não tem deploy publicado.
- O catálogo de fontes não significa que os dados foram importados.
- O MVP não está pronto para coleta real de opinião política ou dados pessoais sensíveis.
- RLS ainda não cobre `users` nem todas as futuras tabelas tenant-owned.
- A role de aplicação ainda possui CREATE no schema para executar Alembic; separar role de migração e runtime antes de produção.
- Ainda faltam MFA, revogação avançada de sessão, CAWI, CATI, aplicativo offline, supervisão de campo e motor estatístico.

## Próximas etapas
1. Testar o provisionamento em um volume legado real, com backup e conferência das permissões antes/depois.
2. Estender RLS à tabela de usuários e demais entidades tenant-owned.
3. Separar privilégios de migração e runtime.
4. Adicionar autorização por função, MFA e revogação de sessões.
5. Implementar catálogo de indicadores e ingestão com proveniência.
6. Projetar coleta presencial, CAWI e CATI com controles metodológicos e de privacidade.

## Regras de continuidade
- Documentar decisões em `docs/DECISIONS/`.
- Não inventar dados de moradores nem resultados de pesquisas.
- Não misturar comunicação institucional, propaganda e pesquisa técnica.
- Preservar consentimento, transparência, minimização de dados e auditoria.
