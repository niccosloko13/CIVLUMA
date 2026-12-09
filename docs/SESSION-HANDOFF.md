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
- Cinco testes de fumaça da API aprovados localmente e no GitHub Actions.
- Workflow `API tests` ativo em pushes e pull requests que alterem `apps/api/**`.
- Workflow de bootstrap executado com sucesso; arquivos temporários de publicação removidos.

## Limites conhecidos
- Build/lint do frontend ainda não foram confirmados: a instalação npm excedeu o tempo disponível neste ambiente.
- Não existe deploy publicado.
- O catálogo de fontes não significa que os dados foram importados.
- O MVP não está pronto para coleta real de opinião política ou dados pessoais sensíveis.
- Ainda faltam migrations, RLS multi-tenant, MFA, controles avançados de sessão, CAWI, CATI, aplicativo offline, supervisão de campo e motor estatístico.

## Próximas etapas
1. Instalar dependências e validar `npm run lint` e `npm run build`.
2. Adicionar migrations Alembic e testes de isolamento multi-tenant.
3. Implementar gestão de fontes/indicadores com proveniência e atualização rastreável.
4. Projetar coleta presencial, CAWI e CATI com controles metodológicos e de privacidade.
5. Submeter o fluxo de pesquisa a revisão jurídica, metodológica e de segurança antes de qualquer coleta real.

## Regras de continuidade
- Documentar decisões em `docs/DECISIONS/`.
- Não inventar dados de moradores nem resultados de pesquisas.
- Não misturar comunicação institucional, propaganda e pesquisa técnica.
- Preservar consentimento, transparência, minimização de dados e auditoria.
