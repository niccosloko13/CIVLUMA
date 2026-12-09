from sqlalchemy import create_engine, event, text
from sqlalchemy.orm import Session, declarative_base, sessionmaker
from app.core.config import settings

connect_args = {"check_same_thread": False} if settings.database_url.startswith("sqlite") else {}
engine = create_engine(settings.database_url, pool_pre_ping=True, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False, expire_on_commit=False)
Base = declarative_base()


@event.listens_for(Session, "after_begin")
def apply_organization_context(session, transaction, connection):
    """Set transaction-local tenant context for PostgreSQL row-level security."""
    organization_id = session.info.get("organization_id")
    if organization_id and connection.dialect.name == "postgresql":
        connection.execute(
            text("SELECT set_config('app.current_organization_id', :organization_id, true)"),
            {"organization_id": organization_id},
        )


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
