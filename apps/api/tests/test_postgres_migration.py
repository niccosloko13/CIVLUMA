"""PostgreSQL integration tests for migrations, RLS, and API bootstrap."""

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

            self.assertEqual(version, "0002_tenant_rls")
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

            primary_login = client.post(
                "/api/v1/auth/login",
                json={
                    "email": os.environ["BOOTSTRAP_ADMIN_EMAIL"],
                    "password": os.environ["BOOTSTRAP_ADMIN_PASSWORD"],
                },
            )
            self.assertEqual(primary_login.status_code, 200, primary_login.text)
            primary_headers = {
                "Authorization": f"Bearer {primary_login.json()['access_token']}"
            }

            from app.db import SessionLocal
            from app.models import AuditEvent, Organization, SurveyProject, User
            from app.security import hash_password

            with SessionLocal() as db:
                organization = Organization(name="Second CI Tenant", slug="second-ci-tenant")
                db.add(organization)
                db.flush()
                db.add(
                    User(
                        organization_id=organization.id,
                        email="second-admin@civluma.test",
                        password_hash=hash_password("Second-Tenant-Password-123!"),
                        role="admin",
                        is_active=True,
                    )
                )
                db.commit()

            primary_payload = {
                "title": "Primary tenant project",
                "purpose": "Verify row-level security",
                "target_population": "Primary tenant test group",
                "collection_modes": ["online"],
            }
            self.assertEqual(
                client.post("/api/v1/surveys", headers=primary_headers, json=primary_payload).status_code,
                200,
            )

            secondary_login = client.post(
                "/api/v1/auth/login",
                json={
                    "email": "second-admin@civluma.test",
                    "password": "Second-Tenant-Password-123!",
                },
            )
            self.assertEqual(secondary_login.status_code, 200, secondary_login.text)
            secondary_headers = {
                "Authorization": f"Bearer {secondary_login.json()['access_token']}"
            }
            secondary_payload = {
                "title": "Secondary tenant project",
                "purpose": "Verify row-level security",
                "target_population": "Secondary tenant test group",
                "collection_modes": ["online"],
            }
            self.assertEqual(
                client.post("/api/v1/surveys", headers=secondary_headers, json=secondary_payload).status_code,
                200,
            )

            primary_titles = {
                row["title"] for row in client.get("/api/v1/surveys", headers=primary_headers).json()
            }
            secondary_titles = {
                row["title"] for row in client.get("/api/v1/surveys", headers=secondary_headers).json()
            }
            self.assertIn(primary_payload["title"], primary_titles)
            self.assertNotIn(secondary_payload["title"], primary_titles)
            self.assertIn(secondary_payload["title"], secondary_titles)
            self.assertNotIn(primary_payload["title"], secondary_titles)

            # A database session without tenant context must see no tenant-owned rows,
            # even when using the application table owner role.
            with SessionLocal() as db:
                self.assertEqual(db.query(SurveyProject).count(), 0)
                self.assertEqual(db.query(AuditEvent).count(), 0)


if __name__ == "__main__":
    unittest.main()
