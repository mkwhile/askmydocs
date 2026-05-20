# infra · AskMyDocs

Tres versiones de la arquitectura, una por carpeta. Todas con OpenTofu.

| Carpeta | Versión | Cuándo |
|---|---|---|
| `v1-fargate/` | v1 monolito Fargate + Aurora pgvector | Días 10-19 del plan |
| `v2-serverless/` | v2 Lambda + Step Functions + DynamoDB + OpenSearch Serverless | Días 20-26 |
| `v3-eks/` | v3 EKS con Fargate profile + IRSA + Argo CD | Días 36-42 (post-examen) |
| `modules/` | módulos OpenTofu compartidos (vpc, etc.) | siempre |

## Por qué OpenTofu

Fork open-source de Terraform tras el cambio a Business Source License. Drop-in compatible. Ver `docs/adr/001-stack-decision.md`.

## State remoto

Cada stack usa un backend S3 con DynamoDB lock. El bootstrap del backend está en el repo `aws-saa-prep/infra/00-bootstrap/`.

## Aplicar

```bash
cd infra/v1-fargate
tofu init
tofu plan
tofu apply
```

Cada carpeta tiene su propio README con detalles específicos.

## Coste de cada versión

Ver `docs/COSTS.md` del root.
