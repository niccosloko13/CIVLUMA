"""Enforce tenant isolation for project and audit records in PostgreSQL.

Revision ID: 0002_tenant_rls
Revises: 0001_initial
Create Date: 2026-12-09
"""

from alembic import op

revision = "0002_tenant_rls"
down_revision = "0001_initial"
branch_labels = None
depends_on = None


def upgrade() -> None:
    if op.get_bind().dialect.name != "postgresql":
        return

    op.execute("ALTER TABLE survey_projects ENABLE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE survey_projects FORCE ROW LEVEL SECURITY")
    op.execute(
        """
        CREATE POLICY tenant_isolation_survey_projects
        ON survey_projects
        USING (
            organization_id = current_setting('app.current_organization_id', true)
        )
        WITH CHECK (
            organization_id = current_setting('app.current_organization_id', true)
        )
        """
    )

    op.execute("ALTER TABLE audit_events ENABLE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE audit_events FORCE ROW LEVEL SECURITY")
    op.execute(
        """
        CREATE POLICY tenant_isolation_audit_events
        ON audit_events
        USING (
            organization_id = current_setting('app.current_organization_id', true)
        )
        WITH CHECK (
            organization_id = current_setting('app.current_organization_id', true)
        )
        """
    )


def downgrade() -> None:
    if op.get_bind().dialect.name != "postgresql":
        return

    op.execute("DROP POLICY IF EXISTS tenant_isolation_audit_events ON audit_events")
    op.execute("ALTER TABLE audit_events NO FORCE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE audit_events DISABLE ROW LEVEL SECURITY")

    op.execute("DROP POLICY IF EXISTS tenant_isolation_survey_projects ON survey_projects")
    op.execute("ALTER TABLE survey_projects NO FORCE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE survey_projects DISABLE ROW LEVEL SECURITY")
