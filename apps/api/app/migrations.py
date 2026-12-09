from pathlib import Path

from alembic import command
from alembic.config import Config
from sqlalchemy import inspect

from app import models  # noqa: F401
from app.db import Base, engine


def _alembic_config() -> Config:
    config_path = Path(__file__).resolve().parents[1] / "alembic.ini"
    return Config(str(config_path))


def upgrade_database() -> None:
    """Apply migrations, safely adopting a matching pre-Alembic MVP schema."""
    config = _alembic_config()
    inspector = inspect(engine)
    existing_tables = set(inspector.get_table_names())
    model_tables = set(Base.metadata.tables)

    if "alembic_version" not in existing_tables and existing_tables.intersection(model_tables):
        missing_tables = model_tables - existing_tables
        mismatched_columns = {}
        for table_name in sorted(model_tables.intersection(existing_tables)):
            expected = {column.name for column in Base.metadata.tables[table_name].columns}
            actual = {column["name"] for column in inspector.get_columns(table_name)}
            if expected != actual:
                mismatched_columns[table_name] = {
                    "missing": sorted(expected - actual),
                    "unexpected": sorted(actual - expected),
                }

        if missing_tables or mismatched_columns:
            raise RuntimeError(
                "O banco existente não corresponde integralmente ao schema CIVLUMA "
                "conhecido. Faça backup e crie uma migração de compatibilidade antes "
                f"de continuar. Tabelas ausentes: {sorted(missing_tables)}. "
                f"Colunas divergentes: {mismatched_columns}."
            )

        command.stamp(config, "head")
        return

    command.upgrade(config, "head")
