# CIVLUMA — roadmap

## P0 — MVP administrativo
- [x] Identidade CIVLUMA aplicada ao painel.
- [x] Login administrativo com Argon2 e JWT.
- [x] Bootstrap do primeiro administrador por ambiente.
- [x] Dashboard com contagens do banco.
- [x] Cadastro/listagem de projetos de pesquisa.
- [x] Catálogo inicial de fontes públicas.
- [x] Cadastro do município piloto.
- [x] Migrations iniciais versionadas com Alembic.
- [x] Testes automatizados de API em SQLite e PostgreSQL.
- [x] Lint e build de produção do frontend.
- [x] RLS inicial em projetos e eventos de auditoria, com teste cross-tenant em role não-superuser.
- [x] Provisionamento Compose de role de aplicação sem superuser.
- [ ] RLS na tabela de usuários e em todas as entidades tenant-owned.
- [ ] Separar role de migração e role de runtime.
- [ ] Testes de interface ponta a ponta.
- [ ] MFA, recuperação de senha e revogação de sessão.
- [ ] Auditoria independente de segurança e privacidade.

## P1 — Inteligência municipal
- [ ] Catálogo de indicadores com fonte, unidade, período e proveniência.
- [ ] Pipeline IBGE.
- [ ] Pipeline PNCP.
- [ ] Pipeline TCE-SP.
- [ ] Dados eleitorais oficiais TSE.
- [ ] Importação documental e atualização rastreável.

## P2 — Operação de pesquisa multimodo
- [ ] Versionamento de questionários.
- [ ] Plano amostral e estratos.
- [ ] Portal CAWI.
- [ ] Aplicativo Android F2F offline.
- [ ] Sincronização idempotente.
- [ ] Supervisão e auditoria de entrevistas.
- [ ] Avaliação de efeitos de modo e ponderação.

## P3 — Inteligência e escala
- [ ] Mapas com PostGIS.
- [ ] Relatórios PDF.
- [ ] Assistente IA com recuperação de evidências.
- [ ] Multi-organização completo.
- [ ] Expansão para novos municípios.
