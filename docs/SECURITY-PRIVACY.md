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

## Pendente antes de produção
- MFA para usuários privilegiados.
- Refresh tokens e revogação de sessão.
- Rate limiting e proteção contra brute force.
- CSRF e política de cookies caso a autenticação migre para cookies.
- RLS PostgreSQL e testes cross-tenant.
- Gestão de segredos e rotação de chaves.
- Backups criptografados e teste de restauração.
- Monitoramento, resposta a incidentes e revisão independente.
- Política de autorização por função para operações administrativas.

## Dados sensíveis
Opinião política é dado pessoal sensível na LGPD. Antes de qualquer coleta real, definir controlador e operador, finalidade, base legal, minimização, retenção, aviso de privacidade, controles de acesso e avaliação jurídica. Não associar respostas a cadastro identificável de moradores.

## Localização
Não fazer rastreamento contínuo e oculto. Coletar somente dados mínimos, com transparência e justificativa operacional.
