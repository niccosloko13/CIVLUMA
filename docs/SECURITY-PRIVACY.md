# Segurança e privacidade — CIVLUMA

Este documento define requisitos; não declara conformidade concluída.

## Implementado no MVP
- Hash de senha Argon2.
- Token JWT com expiração configurável.
- Login administrativo.
- Sessão mantida no sessionStorage do navegador.
- Rotas da API de negócio exigem token.
- Organização do usuário vinculada aos projetos de pesquisa.
- Histórico de schema versionado com Alembic.
- Adoção de banco legado condicionada à conferência de tabelas e colunas esperadas.
- RLS PostgreSQL habilitada e forçada em `survey_projects` e `audit_events`.
- Contexto de organização aplicado por transação a partir do JWT assinado.
- Verificação da organização do token contra o registro do usuário.
- Docker Compose provisiona uma role de aplicação PostgreSQL sem superuser; o segredo administrativo do banco não é enviado ao container da API.
- Testes de integração verificam isolamento entre organizações e bloqueio de consultas sem contexto.

## Pendente antes de produção
- RLS na tabela `users` e em todas as futuras tabelas que contenham dados por organização.
- Separação entre role de migração e role de runtime. No MVP, a role de aplicação ainda precisa de CREATE no schema para aplicar Alembic na inicialização.
- MFA para usuários privilegiados.
- Refresh tokens e revogação de sessão.
- Rate limiting e proteção contra brute force.
- CSRF e política de cookies caso a autenticação migre para cookies.
- Gestão de segredos e rotação de chaves.
- Backups criptografados e teste de restauração.
- Monitoramento, resposta a incidentes e revisão independente.
- Política de autorização por função para operações administrativas.

## Dados sensíveis
Opinião política é dado pessoal sensível na LGPD. Antes de qualquer coleta real, definir controlador e operador, finalidade, base legal, minimização, retenção, aviso de privacidade, controles de acesso e avaliação jurídica. Não associar respostas a cadastro identificável de moradores.

## Localização
Não fazer rastreamento contínuo e oculto. Coletar somente dados mínimos, com transparência e justificativa operacional.
