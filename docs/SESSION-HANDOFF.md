# CIVLUMA — handoff de continuidade

## Repositório
- GitHub: https://github.com/niccosloko13/CIVLUMA
- Branch principal: `main`
- Versão do MVP: `0.2.1`

## Estado atual
- Repositório criado e acessível pela integração GitHub.
- Primeiro commit contém o README institucional e instruções iniciais.
- API FastAPI com SQLAlchemy, autenticação Argon2/JWT e bootstrap administrativo por ambiente.
- Dashboard, catálogo de cinco fontes públicas e CRUD inicial de projetos de pesquisa.
- Frontend Next.js com identidade visual CIVLUMA e fluxos de login/cadastro de projetos.
- Docker Compose com PostgreSQL e API.
- Cinco testes de fumaça da API aprovados em SQLite isolado.
- Workflow de CI preparado para executar os testes da API.

## Limites conhecidos
- Build/lint do frontend ainda não foram confirmados neste ambiente: a instalação npm excedeu o tempo disponível.
- Não existe deploy publicado.
- O catálogo de fontes não significa que os dados foram importados.
- O MVP não está pronto para coleta real de opinião política ou dados pessoais sensíveis.
- Ainda faltam migrations, RLS multi-tenant, MFA, controles avançados de sessão, CAWI, CATI, aplicativo offline, supervisão de campo e motor estatístico.

## Próximas etapas
1. Confirmar a publicação de todos os arquivos no repositório e o CI.
2. Instalar dependências e validar `npm run lint` e `npm run build`.
3. Adicionar migrations Alembic e testes de isolamento multi-tenant.
4. Implementar gestão de fontes/indicadores com proveniência e atualização rastreável.
5. Projetar coleta presencial, CAWI e CATI com controles metodológicos e de privacidade.
6. Submeter o fluxo de pesquisa a revisão jurídica, metodológica e de segurança antes de qualquer coleta real.

## Regras de continuidade
- Documentar decisões em `docs/DECISIONS/`.
- Não inventar dados de moradores nem resultados de pesquisas.
- Não misturar comunicação institucional, propaganda e pesquisa técnica.
- Preservar consentimento, transparência, minimização de dados e auditoria.
