# 📄 AskMyDocs

> Mini RAG sobre tus documentos. Sube PDFs, pregúntale a Claude lo que necesites, recibe respuestas con citas a las fuentes.

Proyecto-laboratorio que **migra entre 3 arquitecturas AWS** (Fargate → Serverless → EKS) manteniendo el mismo dominio funcional. Hecho como portfolio en paralelo a preparar la certificación AWS SAA-C03.

[![CI](https://github.com/USER/askmydocs/actions/workflows/ci.yml/badge.svg)](#)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](#)
[![OpenTofu](https://img.shields.io/badge/IaC-OpenTofu-yellow)](#)

---

## ✨ Qué hace

1. Te logueas (Cognito).
2. Subes PDFs vía presigned URL a S3.
3. El sistema los procesa async: extrae texto (Textract) → trocea en chunks → genera embeddings (Bedrock Titan) → indexa en vector store.
4. Haces preguntas en una UI tipo chat: el sistema busca chunks relevantes, los pasa a Claude (Bedrock) como contexto, te devuelve la respuesta **con citas a los documentos fuente**.

---

## 🏗️ Tres arquitecturas

| Versión | Plataforma | Compute | Storage | Vector store | DB metadata |
|---|---|---|---|---|---|
| **v1** | ECS Fargate | Container | S3 | Aurora pgvector | Aurora Postgres |
| **v2** | Serverless | Lambda + Step Functions | S3 | OpenSearch Serverless | DynamoDB |
| **v3** | Kubernetes | EKS Fargate | S3 (+ EFS para shared) | OpenSearch Serverless | DynamoDB |

Cada versión tiene su carpeta en `infra/` con OpenTofu y su propio README con cómo deployar.

Ver `docs/diagrams/` para diagramas. Ver `docs/adr/` para por qué cada decisión.

---

## 🧰 Stack

- **Backend**: Hono + TypeScript (Node.js 22 LTS)
- **Frontend**: Next.js 15 (React 19, App Router) + Tailwind + shadcn/ui
- **AI**: AWS Bedrock (Claude Haiku/Sonnet + Titan Embeddings)
- **IaC**: OpenTofu
- **CI/CD**: GitHub Actions
- **Auth**: Cognito User Pool
- **Async**: Step Functions + Lambda (v2/v3), SQS + Lambda (v1)

---

## 📂 Estructura

```
askmydocs/
├── apps/
│   ├── api/                  Hono TypeScript backend
│   └── web/                  Next.js frontend
├── infra/
│   ├── v1-fargate/           OpenTofu para v1
│   ├── v2-serverless/        OpenTofu para v2
│   ├── v3-eks/               OpenTofu para v3
│   └── modules/              módulos compartidos (vpc, etc.)
├── docs/
│   ├── adr/                  Architecture Decision Records
│   ├── diagrams/             Mermaid + drawio
│   └── post-mortem/          notas de fase
├── .github/
│   └── workflows/            CI: lint, build, tofu fmt -check
└── README.md
```

---

## 🚀 Cómo correr localmente

```bash
# Asume Node 22 + pnpm + Docker
pnpm install

# API
cd apps/api
pnpm dev   # http://localhost:3000

# Web
cd apps/web
pnpm dev   # http://localhost:3001
```

Para deploy a AWS: ver el README de la versión que quieras deployar (`infra/v1-fargate/README.md`, etc.).

---

## 📚 Aprendizajes (post-mortems)

- `docs/post-mortem/v1-fargate.md` — qué aprendí del monolito Fargate
- `docs/post-mortem/v2-serverless.md` — qué cambió en serverless
- `docs/post-mortem/eks-week.md` — la semana que jugué con Kubernetes

---

## 📜 ADRs principales

- [ADR 001 · Stack decision (Hono + Next.js + OpenTofu + Bedrock)](docs/adr/001-stack-decision.md)
- [ADR 002 · Storage strategy v1 (S3 + Aurora pgvector)](docs/adr/002-storage-strategy.md)
- [ADR 003 · v2 architecture (why serverless)](docs/adr/003-v2-architecture.md)
- [ADR 004 · v3 architecture (why EKS)](docs/adr/004-eks-rationale.md)

---

## 💰 Coste (orden de magnitud)

| Versión | Coste/día idle | Coste/día activo |
|---|---|---|
| v1 (Fargate) | ~$3 | ~$5-7 |
| v2 (Serverless) | < $0.10 | < $0.50 |
| v3 (EKS) | ~$2.50 (control plane) | ~$5-8 |

Detalle en `docs/COSTS.md`.

---

## 📜 Licencia

MIT.
