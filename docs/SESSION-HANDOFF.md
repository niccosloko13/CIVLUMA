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
- Docker Compose com PostgreSQL e API.
- Cinco testes de fumaça da API aprovados; suíte ampliada para verificar a versão Alembic.
- Workflow `API tests` ativo em pushes e pull requests que alterem a API.
- Workflow `Web checks` ativo: ESLint e build de produção do Next.js aprovados.
- Migrations iniciais versionadas com Alembic.
- Banco legado do MVP só é adotado se tabelas e colunas corresponderem ao modelo conhecido.
- Workflow de bootstrap executado com sucesso; arquivos temporários de publicação removidos.

## Limites conhecidos
- O repositório ainda não tem deploy publicado.
- O catálogo de fontes não significa que os dados foram importados.
- O MVP não está pronto para coleta real de opinião política ou dados pessoais sensíveis.
- Ainda faltam RLS multi-tenant, MFA, revogação avançada de sessão, CAWI, CATI, aplicativo offline, supervisão de campo e motor estatístico.
- A migração inicial precisa ser validada pelo CI contra SQLite; PostgreSQL ainda precisa de teste de integração dedicado.

## Próximas etapas
1. Confirmar os testes de API após a entrada das migrations.
2. Testar migração e inicialização com PostgreSQL real.
3. Implementar testes de isolamento entre organizações e RLS.
4. Adicionar autorização por função, MFA e revogação de sessões.
5. Implementar catálogo de indicadores e ingestão com proveniência.
6. Projetar coleta presencial, CAWI e CATI com controles metodológicos e de privacidade.

## Regras de continuidade
- Documentar decisões em `docs/DECISIONS/`.
- Não inventar dados de moradores nem resultados de pesquisas.
- Não misturar comunicação institucional, propaganda e pesquisa técnica.
- Preservar consentimento, transparência, minimização de dados e auditoria.
