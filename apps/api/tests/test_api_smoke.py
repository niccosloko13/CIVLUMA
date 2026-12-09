"""Repeatable smoke tests for the CIVLUMA API using an isolated SQLite database."""

import os
import tempfile
import unittest

from sqlalchemy import text

_DB_FILE = tempfile.NamedTemporaryFile(prefix="civluma-test-", suffix=".sqlite3", delete=False)
_DB_FILE.close()
os.environ["DATABASE_URL"] = f"sqlite:///{_DB_FILE.name}"
os.environ["JWT_SECRET"] = "civluma-test-secret-at-least-32-characters-long"
os.environ["BOOTSTRAP_ADMIN_EMAIL"] = "admin@civluma.local"
os.environ["BOOTSTRAP_ADMIN_PASSWORD"] = "Test-Password-For-CIVLUMA-123!"
os.environ["BOOTSTRAP_ORG_NAME"] = "CIVLUMA Test"

from fastapi.testclient import TestClient  # noqa: E402
from app.db import SessionLocal, engine  # noqa: E402
from app.main import app  # noqa: E402
from app.models import Organization, User  # noqa: E402
from app.security import hash_password  # noqa: E402


class CivlumaApiSmokeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client_context = TestClient(app)
        cls.client = cls.client_context.__enter__()
        response = cls.client.post(
            "/api/v1/auth/login",
            json={"email": "admin@civluma.local", "password": "Test-Password-For-CIVLUMA-123!"},
        )
        if response.status_code != 200:
            raise RuntimeError(f"Test admin login failed: {response.text}")
        cls.token = response.json()["access_token"]
        cls.headers = {"Authorization": f"Bearer {cls.token}"}

    @classmethod
    def tearDownClass(cls):
        cls.client_context.__exit__(None, None, None)
        try:
            os.unlink(_DB_FILE.name)
        except FileNotFoundError:
            pass

    def test_health_reports_database_connection(self):
        response = self.client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["database"], "connected")

    def test_schema_is_managed_by_alembic(self):
        with engine.connect() as connection:
            version = connection.execute(text("SELECT version_num FROM alembic_version")).scalar_one()
        self.assertEqual(version, "0002_tenant_rls")

    def test_protected_routes_reject_anonymous_requests(self):
        response = self.client.get("/api/v1/sources")
        self.assertEqual(response.status_code, 401)

    def test_invalid_password_is_rejected(self):
        response = self.client.post(
            "/api/v1/auth/login",
            json={"email": "admin@civluma.local", "password": "incorrect"},
        )
        self.assertEqual(response.status_code, 401)

    def test_authenticated_user_and_source_catalog(self):
        me = self.client.get("/api/v1/auth/me", headers=self.headers)
        sources = self.client.get("/api/v1/sources", headers=self.headers)
        self.assertEqual(me.status_code, 200)
        self.assertEqual(me.json()["role"], "admin")
        self.assertEqual(sources.status_code, 200)
        self.assertEqual(len(sources.json()), 5)
        self.assertTrue(all(source["integration_status"] == "cataloged" for source in sources.json()))

    def test_surveys_are_scoped_to_the_authenticated_organization(self):
        with SessionLocal() as db:
            organization = Organization(name="Second Test Org", slug="second-test-org")
            db.add(organization)
            db.flush()
            db.add(
                User(
                    organization_id=organization.id,
                    email="other@civluma.local",
                    password_hash=hash_password("Other-Test-Password-123!"),
                    role="admin",
                    is_active=True,
                )
            )
            db.commit()

        other_login = self.client.post(
            "/api/v1/auth/login",
            json={"email": "other@civluma.local", "password": "Other-Test-Password-123!"},
        )
        self.assertEqual(other_login.status_code, 200, other_login.text)
        other_headers = {"Authorization": f"Bearer {other_login.json()['access_token']}"}

        primary_payload = {
            "title": "Projeto da organização principal",
            "purpose": "Validar segregação de projetos",
            "target_population": "Equipe de teste A",
            "collection_modes": ["online"],
        }
        secondary_payload = {
            "title": "Projeto da segunda organização",
            "purpose": "Validar segregação de projetos",
            "target_population": "Equipe de teste B",
            "collection_modes": ["online"],
        }
        primary_created = self.client.post("/api/v1/surveys", headers=self.headers, json=primary_payload)
        secondary_created = self.client.post("/api/v1/surveys", headers=other_headers, json=secondary_payload)
        self.assertEqual(primary_created.status_code, 200, primary_created.text)
        self.assertEqual(secondary_created.status_code, 200, secondary_created.text)

        primary_rows = self.client.get("/api/v1/surveys", headers=self.headers).json()
        secondary_rows = self.client.get("/api/v1/surveys", headers=other_headers).json()
        self.assertTrue(any(row["title"] == primary_payload["title"] for row in primary_rows))
        self.assertFalse(any(row["title"] == secondary_payload["title"] for row in primary_rows))
        self.assertTrue(any(row["title"] == secondary_payload["title"] for row in secondary_rows))
        self.assertFalse(any(row["title"] == primary_payload["title"] for row in secondary_rows))

    def test_create_and_list_survey_project(self):
        payload = {
            "title": "Pesquisa piloto de serviços",
            "purpose": "Mapear prioridades de serviços públicos",
            "target_population": "Moradores adultos do município",
            "collection_modes": ["face_to_face", "online"],
        }
        created = self.client.post("/api/v1/surveys", headers=self.headers, json=payload)
        self.assertEqual(created.status_code, 200, created.text)
        self.assertEqual(created.json()["methodology_status"], "draft")
        listed = self.client.get("/api/v1/surveys", headers=self.headers)
        self.assertEqual(listed.status_code, 200)
        self.assertTrue(any(row["title"] == payload["title"] for row in listed.json()))


if __name__ == "__main__":
    unittest.main()
