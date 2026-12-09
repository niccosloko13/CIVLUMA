#!/bin/sh
set -eu

if [ "$APP_DB_USER" = "$POSTGRES_ADMIN_USER" ]; then
  echo "APP_DB_USER precisa ser diferente de POSTGRES_USER" >&2
  exit 1
fi

psql -h db -U "$POSTGRES_ADMIN_USER" -d "$POSTGRES_DB" -v ON_ERROR_STOP=1 \
  --set=app_user="$APP_DB_USER" \
  --set=app_password="$APP_DB_PASSWORD" \
  --set=db_name="$POSTGRES_DB" <<'SQL'
SELECT format('CREATE ROLE %I LOGIN', :'app_user')
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = :'app_user') \gexec

ALTER ROLE :"app_user" WITH LOGIN PASSWORD :'app_password'
  NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION;

GRANT CONNECT ON DATABASE :"db_name" TO :"app_user";
GRANT USAGE, CREATE ON SCHEMA public TO :"app_user";

SELECT format('ALTER TABLE %I.%I OWNER TO %I', schemaname, tablename, :'app_user')
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN (
    'organizations', 'users', 'municipalities',
    'data_sources', 'survey_projects', 'audit_events', 'alembic_version'
  ) \gexec
SQL
