# CIVLUMA — Plataforma de Inteligência Pública

**Produto:** CIVLUMA Plataforma  
**Município piloto:** São Bernardo do Campo — SP (IBGE 3548708)  
**Versão:** 0.2.1 — MVP administrativo inicial  
**Marca:** CIVLUMA — Inteligência Pública

## O que funciona nesta versão

- Login administrativo com senha armazenada em Argon2 e token JWT.
- Inicialização do primeiro administrador por variáveis de ambiente.
- Dashboard com contagens do banco de dados.
- Cadastro e listagem de projetos de pesquisa.
- Catálogo de fontes públicas, marcado como catálogo — não como dados já importados.
- Cadastro do município piloto.
- Registro de eventos administrativos básicos.
- PostgreSQL via Docker Compose e SQLite para testes locais da API.
- Migrations versionadas com Alembic, aplicadas na inicialização da API.
- RLS PostgreSQL inicial em projetos e eventos de auditoria.
- Role de aplicação PostgreSQL sem superuser provisionada pelo Docker Compose.
- Interface responsiva com identidade CIVLUMA azul-marinho, branco e prata.
- Testes automatizados da API e pipelines de CI para API, PostgreSQL, lint e build web.

## O que ainda não está pronto

- RLS na tabela de usuários e em todas as futuras tabelas com dados por organização.
- Separação de role de migração e role de runtime.
- Aplicativo Android de coleta offline.
- Sincronização de entrevistas.
- Portal CAWI para participantes.
- CATI/entrevista telefônica.
- Motor estatístico e ponderação.
- Integrações automáticas com IBGE, TCE-SP, PNCP e TSE.
- Gestão completa de entrevistadores e supervisores.
- MFA, recuperação de senha e gestão avançada de sessões.

**Não usar esta versão para coletar opiniões políticas ou dados pessoais sensíveis.** O MVP é uma fundação administrativa e de gestão de projetos. A operação de pesquisa só deve começar após revisão jurídica, metodológica e de segurança.

## Requisitos

- Docker Desktop/Engine e Docker Compose.
- Node.js 20+ (para executar o frontend fora do Docker).
- Python 3.11+ (opcional, para executar a API fora do Docker).

## Configuração local

### Windows (atalho)

Com Docker Desktop e Node.js 20+ instalados, execute PowerShell na pasta do projeto:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\start-windows.ps1
```

O script cria `.env` local, gera senhas administrativas e de aplicação, sobe PostgreSQL/API e inicia o painel web. Guarde a senha exibida no primeiro início. O script não sobrescreve um `.env` existente. Para parar os serviços sem apagar o banco, execute `.\scripts\stop-windows.ps1`.

### Manual

1. Copie `.env.example` para `.env`.
2. Defina `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_PASSWORD`, `POSTGRES_PASSWORD`, `APP_DB_PASSWORD` e `JWT_SECRET` com valores fortes e exclusivos.
3. `POSTGRES_USER/POSTGRES_PASSWORD` são a conta administrativa local do banco. `APP_DB_USER/APP_DB_PASSWORD` são a role não-superuser usada pela API.
4. Nunca publique `.env` nem credenciais no Git.
5. Suba banco e API:

```bash
docker compose up --build -d db api
```

O serviço `db-setup` provisiona a role de aplicação, transfere apenas as tabelas CIVLUMA conhecidas para ela e a API aplica automaticamente as migrations pendentes. A senha administrativa do PostgreSQL não é enviada ao container da API.

API: http://localhost:8000  
OpenAPI: http://localhost:8000/docs  
Health: http://localhost:8000/health

6. Execute o frontend:

```bash
cd apps/web
npm install
npm run dev
```

Frontend: http://localhost:3000

## Primeiro acesso

O primeiro administrador é criado na inicialização somente quando as variáveis abaixo estiverem configuradas:

- `BOOTSTRAP_ADMIN_EMAIL`
- `BOOTSTRAP_ADMIN_PASSWORD`
- `BOOTSTRAP_ORG_NAME`
- `JWT_SECRET` com pelo menos 32 caracteres

Se o administrador já existir, a senha não será sobrescrita automaticamente.

## Estrutura

```text
apps/api/       FastAPI + SQLAlchemy + Alembic + autenticação
apps/web/       Next.js + interface CIVLUMA
infra/db/       scripts de provisionamento do banco
docs/           produto, arquitetura, segurança e roadmap
.github/        automação de testes
```

## Testes da API

```bash
cd apps/api
python -m pip install -r requirements-dev.txt
python -m unittest discover -s tests -v
```

## Validação do frontend

```bash
cd apps/web
npm install
npm run lint
npm run build
```

O GitHub Actions executa testes da API em SQLite e PostgreSQL via Docker Compose, além das verificações de lint/build do frontend.

## Próximas etapas

1. Estender RLS à identidade e a todas as tabelas tenant-owned.
2. Separar role de migração e role de runtime.
3. MFA, revogação de sessão e autorização por função.
4. CRUD de fontes e indicadores com proveniência.
5. Coleta CAWI e aplicativo Android offline.
6. Supervisão de campo e processamento estatístico.
