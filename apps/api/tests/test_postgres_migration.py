"""PostgreSQL integration test for the versioned schema and API bootstrap."""

import os
import unittest

POSTGRES_URL = os.environ.get("DATABASE_URL", "")


@unittest.skipUnless(POSTGRES_URL.startswith("postgresql"), "requires a PostgreSQL DATABASE_URL")
class PostgreSQLMigrationTests(unittest.TestCase):
    def test_fresh_postgres_database_migrates_and_bootstraps(self):
        from fastapi.testclient import TestClient
        from sqlalchemy import text

        from app.db import engine
        from app.main import app

        with TestClient(app) as client:
            health = client.get("/health")
            self.assertEqual(health.status_code, 200, health.text)
            self.assertEqual(health.json()["database"], "connected")

            with engine.connect() as connection:
                version = connection.execute(
                    text("SELECT version_num FROM alembic_version")
                ).scalar_one()
                table_names = set(
                    connection.execute(
                        text(
                            "SELECT tablename FROM pg_tables "
                            "WHERE schemaname = current_schema()"
                        )
                    ).scalars()
                )

            self.assertEqual(version, "0001_initial")
            self.assertTrue(
                {
                    "organizations",
                    "users",
                    "municipalities",
                    "data_sources",
                    "survey_projects",
                    "audit_events",
                }.issubset(table_names)
            )

            login = client.post(
                "/api/v1/auth/login",
                json={
                    "email": os.environ["BOOTSTRAP_ADMIN_EMAIL"],
                    "password": os.environ["BOOTSTRAP_ADMIN_PASSWORD"],
                },
            )
            self.assertEqual(login.status_code, 200, login.text)


if __name__ == "__main__":
    unittest.main()
