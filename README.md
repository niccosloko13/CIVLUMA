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
- Interface responsiva com identidade CIVLUMA azul-marinho, branco e prata.
- Testes de fumaça da API e workflow de CI no GitHub Actions.

## O que ainda não está pronto

- Aplicativo Android de coleta offline.
- Sincronização de entrevistas.
- Portal CAWI para participantes.
- CATI/entrevista telefônica.
- Motor estatístico e ponderação.
- Integrações automáticas com IBGE, TCE-SP, PNCP e TSE.
- Gestão completa de entrevistadores e supervisores.
- RLS no PostgreSQL e testes formais de isolamento multi-tenant.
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

O script cria `.env` local, gera uma senha administrativa aleatória, sobe PostgreSQL/API e inicia o painel web. Guarde a senha exibida no primeiro início. O script não sobrescreve um `.env` existente. Para parar os serviços sem apagar o banco, execute `.\scripts\stop-windows.ps1`.

### Manual

1. Copie `.env.example` para `.env`.
2. Defina `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_PASSWORD`, `POSTGRES_PASSWORD` e `JWT_SECRET` com valores fortes e exclusivos.
3. Nunca publique `.env` nem credenciais no Git.
4. Suba banco e API:

```bash
docker compose up --build -d db api
```

API: http://localhost:8000  
OpenAPI: http://localhost:8000/docs  
Health: http://localhost:8000/health

5. Execute o frontend:

```bash
cd apps/web
npm install
npm run dev
```

Frontend: http://localhost:3000

## Primeiro acesso

O primeiro administrador é criado na inicialização somente quando as três variáveis abaixo estiverem configuradas:

- `BOOTSTRAP_ADMIN_EMAIL`
- `BOOTSTRAP_ADMIN_PASSWORD`
- `BOOTSTRAP_ORG_NAME`

Se o administrador já existir, a senha não será sobrescrita automaticamente.

## Estrutura

```text
apps/api/       FastAPI + SQLAlchemy + autenticação
apps/web/       Next.js + interface CIVLUMA
infra/db/       SQL de referência
docs/           produto, arquitetura, segurança e roadmap
.github/        automação de testes
```

## Testes

```bash
cd apps/api
python -m pip install -r requirements-dev.txt
python -m unittest discover -s tests -v
```

O workflow `API tests` executa os testes de fumaça em pushes e pull requests que alterem a API.

Validação do frontend:

```bash
cd apps/web
npm install
npm run lint
npm run build
```

## Próximas etapas

1. Revisão de segurança e autenticação.
2. Implementar migrations e RLS multi-tenant.
3. Implementar CRUD de fontes e indicadores com proveniência.
4. Construir CAWI e aplicativo Android offline.
5. Construir auditoria de campo e processamento estatístico.
