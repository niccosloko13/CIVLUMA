# Testing and validation

## API smoke tests

The API has repeatable smoke tests using an isolated SQLite database. They cover:

- health endpoint and database connectivity;
- authentication requirement on protected routes;
- rejection of an invalid password;
- authenticated user and source catalogue;
- creation and listing of a research project.

Run locally:

```bash
cd apps/api
python -m pip install -r requirements-dev.txt
python -m unittest discover -s tests -v
```

GitHub Actions runs these tests on pushes and pull requests that touch `apps/api/**`.

## Frontend validation

From `apps/web`:

```bash
npm install
npm run lint
npm run build
```

The frontend build must be checked in an environment where npm dependencies can be installed. A successful API smoke test does not imply that the frontend or Docker deployment has been validated.

## Production-readiness gates

Before handling real respondents or personal data, complete the security, privacy, legal and methodological work listed in `SECURITY-PRIVACY.md` and `ROADMAP.md`.
