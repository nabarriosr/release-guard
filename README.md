# Release Guard

Plantilla de pipeline CI/CD que usé para estandarizar releases en equipos con cadencia quincenal. No es “otro hello world de GitHub Actions” — incluye gates que de verdad bloquean deploy si fallan tests o lint.

## Qué incluye

- Workflow `ci.yml`: install → lint → test → build imagen Docker
- Workflow `deploy.yml`: push a ECR (AWS) solo desde `main` con tag semver
- `Dockerfile` multi-stage para una API Node de ejemplo
- Script `scripts/smoke.sh` post-deploy

## Stack

GitHub Actions · Docker · AWS (ECR/ECS) · Node.js

## Uso

Copia `.github/` a tu repo. Ajusta `AWS_REGION` y `ECR_REPOSITORY` en secrets.

```bash
docker build -t release-guard-api .
docker run -p 8080:8080 release-guard-api
```

## Industria

Cross-industry — nació en logística enterprise pero aplica a cualquier squad con AWS. USP: gates de QA explícitos y artefacto Docker reproducible, alineado a releases cada 2 semanas sin sorpresas en prod.

---

Nestor Barrios
