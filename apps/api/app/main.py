from contextlib import asynccontextmanager
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.orm import Session
from app.core.config import settings
from app.db import engine, get_db, SessionLocal
from app import models
from app.models import Organization, User, Municipality, DataSource, SurveyProject, AuditEvent
from app.schemas import LoginInput, LoginView, UserView, SurveyCreate
from app.security import hash_password, verify_password, create_access_token, current_user
from app.migrations import upgrade_database


def seed_initial_data(db: Session) -> None:
    municipality = db.query(Municipality).filter_by(ibge_code="3548708").first()
    if municipality is None:
        db.add(Municipality(ibge_code="3548708", name="São Bernardo do Campo", state="SP"))
    sources = [
        ("IBGE", "Instituto Brasileiro de Geografia e Estatística", "estatistica", "https://servicodados.ibge.gov.br/api/docs", "Catálogo de APIs e indicadores estatísticos. Nenhum dado foi importado automaticamente."),
        ("TCE-SP", "Tribunal de Contas do Estado de São Paulo", "controle_externo", "https://transparencia.tce.sp.gov.br/", "Portal de transparência e fiscalização municipal. Integração ainda não ativada."),
        ("PNCP", "Portal Nacional de Contratações Públicas", "compras_publicas", "https://www.gov.br/pncp/pt-br", "Dados abertos de contratações públicas. Integração ainda não ativada."),
        ("TSE", "Tribunal Superior Eleitoral", "eleitoral", "https://dadosabertos.tse.jus.br/", "Dados eleitorais oficiais. Integração ainda não ativada."),
        ("Prefeitura de SBC", "Prefeitura de São Bernardo do Campo", "municipal", "https://www.saobernardo.sp.gov.br/", "Portal institucional e publicações municipais. Coleta ainda não configurada."),
    ]
    for name, institution, category, url, description in sources:
        if db.query(DataSource).filter_by(name=name).first() is None:
            db.add(DataSource(name=name, institution=institution, category=category, url=url, description=description, integration_status="cataloged"))
    db.commit()

    email = settings.bootstrap_admin_email.strip().lower()
    password = settings.bootstrap_admin_password
    if email and password and len(settings.jwt_secret) >= 32:
        user = db.query(User).filter_by(email=email).first()
        if user is None:
            slug = "civluma"
            org = db.query(Organization).filter_by(slug=slug).first()
            if org is None:
                org = Organization(name=settings.bootstrap_org_name, slug=slug)
                db.add(org)
                db.flush()
            db.add(User(organization_id=org.id, email=email, password_hash=hash_password(password), role="admin", is_active=True))
            db.commit()


@asynccontextmanager
async def lifespan(app: FastAPI):
    upgrade_database()
    with SessionLocal() as db:
        seed_initial_data(db)
    yield


app = FastAPI(title="CIVLUMA API", version="0.2.1", description="Plataforma de inteligência pública e pesquisa municipal.", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.get("/health", tags=["Operação"])
def health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {"status": "ok", "database": "connected", "environment": settings.app_env}
    except Exception:
        raise HTTPException(status_code=503, detail="Banco de dados indisponível")


@app.post("/api/v1/auth/login", response_model=LoginView, tags=["Autenticação"])
def login(payload: LoginInput, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == payload.email.strip().lower()).first()
    if user is None or not user.is_active or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="E-mail ou senha inválidos")
    return {"access_token": create_access_token(user), "user": user}


@app.get("/api/v1/auth/me", response_model=UserView, tags=["Autenticação"])
def me(user: User = Depends(current_user)):
    return user


@app.get("/api/v1/dashboard/summary", tags=["Dashboard"])
def dashboard_summary(db: Session = Depends(get_db), user: User = Depends(current_user)):
    surveys = db.query(SurveyProject).filter_by(organization_id=user.organization_id).count()
    sources = db.query(DataSource).filter(DataSource.is_active.is_(True)).count()
    municipality = db.query(Municipality).filter_by(ibge_code="3548708").first()
    return {
        "municipality": municipality.name if municipality else "São Bernardo do Campo",
        "municipality_code": "3548708",
        "surveys": surveys,
        "catalogued_sources": sources,
        "active_interviewers": None,
        "validated_responses": None,
        "data_ingestion_status": "not_started",
    }


@app.get("/api/v1/municipalities", tags=["Municípios"])
def municipalities(db: Session = Depends(get_db), user: User = Depends(current_user)):
    rows = db.query(Municipality).order_by(Municipality.name.asc()).all()
    return [{"id": row.id, "ibge_code": row.ibge_code, "name": row.name, "state": row.state} for row in rows]


@app.get("/api/v1/sources", tags=["Fontes"])
def list_sources(db: Session = Depends(get_db), user: User = Depends(current_user)):
    rows = db.query(DataSource).filter(DataSource.is_active.is_(True)).order_by(DataSource.institution.asc()).all()
    return [{"id": x.id, "name": x.name, "institution": x.institution, "category": x.category, "url": x.url, "description": x.description, "integration_status": x.integration_status} for x in rows]


@app.get("/api/v1/surveys", tags=["Pesquisas"])
def list_surveys(db: Session = Depends(get_db), user: User = Depends(current_user)):
    rows = db.query(SurveyProject).filter_by(organization_id=user.organization_id).order_by(SurveyProject.created_at.desc()).all()
    return [{"id": x.id, "title": x.title, "purpose": x.purpose, "target_population": x.target_population, "methodology_status": x.methodology_status, "collection_modes": x.collection_modes, "created_at": x.created_at.isoformat(), "municipality_name": x.municipality.name} for x in rows]


@app.post("/api/v1/surveys", tags=["Pesquisas"])
def create_survey(payload: SurveyCreate, db: Session = Depends(get_db), user: User = Depends(current_user)):
    municipality = db.query(Municipality).filter_by(ibge_code="3548708").first()
    if municipality is None:
        raise HTTPException(status_code=500, detail="Município piloto não cadastrado")
    project = SurveyProject(
        organization_id=user.organization_id,
        municipality_id=municipality.id,
        title=payload.title.strip(),
        purpose=payload.purpose.strip(),
        target_population=payload.target_population.strip(),
        collection_modes=payload.collection_modes,
        methodology_status="draft",
        created_by=user.id,
    )
    db.add(project)
    db.flush()
    db.add(AuditEvent(organization_id=user.organization_id, actor_user_id=user.id, action="survey.created", entity_type="survey_project", entity_id=project.id, metadata_json={"title": project.title}))
    db.commit()
    db.refresh(project)
    return {"id": project.id, "title": project.title, "purpose": project.purpose, "target_population": project.target_population, "methodology_status": project.methodology_status, "collection_modes": project.collection_modes, "created_at": project.created_at.isoformat(), "municipality_name": municipality.name}
