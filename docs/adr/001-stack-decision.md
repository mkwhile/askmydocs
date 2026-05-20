# ADR 001 · Stack decision (Hono + Next.js + OpenTofu + Bedrock)

**Status**: accepted
**Date**: 2026-05-13
**Deciders**: M

---

## Context

Necesito un stack para AskMyDocs que cumpla cuatro criterios:

1. **Minimizar tiempo en código**, maximizar tiempo en AWS. El proyecto es portfolio + lab AWS, no startup MVP.
2. **Portfolio creíble en 2026**: que un visitante senior vea el stack y diga "ok, ha tocado lo que se lleva".
3. **Permitir las 3 arquitecturas previstas** (Fargate / Serverless / EKS) sin reescrituras importantes.
4. **No depender de licenciamiento dudoso** (referido al cambio BSL de Terraform).

## Decision

- **Backend**: Hono + TypeScript sobre Node.js 22 LTS.
- **Frontend**: Next.js 15 (React 19, App Router) + Tailwind + shadcn/ui.
- **IaC**: OpenTofu.
- **AI**: AWS Bedrock (Claude Haiku para chat económico, Titan Embeddings para vectorización).
- **Auth**: Cognito User Pool con JWT.

## Consequences

### Positive
- **Hono** tiene un adapter para AWS Lambda (`@hono/aws-lambda`). El mismo backend corre en Fargate (server tradicional) o en Lambda (serverless) sin reescritura. Para v3 EKS, vuelve al modo server.
- **TypeScript** end-to-end (api + web) reduce errores y facilita compartir tipos.
- **Next.js** es lo que cualquier dev de frontend espera ver en 2026.
- **OpenTofu** es Apache 2.0, fork de Terraform respaldado por Linux Foundation. Sin riesgo BSL.
- **Bedrock** es first-class AWS, no requiere API keys externas (todo va por IAM).

### Negative
- **Bedrock cuesta dinero por token**. Con uso de dev (~hundred queries/mes), estimamos $1-5/mes. Manageable pero no zero.
- **Hono es nuevo (2023+)**: comunidad más pequeña que Express. Algunas integraciones AWS oscuras pueden requerir investigación.
- **Cognito** tiene una API endemoniada para customizar. Si necesito user flows complejos, dolor.

### Neutral
- **Node 22 LTS**: nuevo enough para feel modern, viejo enough para tener soporte. AWS Lambda lo soporta nativamente.

## Alternatives considered

### Alternative 1: Spring Boot 3 (Java 21) + Vue 3
Mi stack histórico en Vexiza. Descartado porque:
- Cold starts en Lambda con Java son mucho más caros (~1-3s incluso con SnapStart).
- Más boilerplate, menos tiempo en AWS.
- Menos "trendy" para portfolio 2026.

### Alternative 2: Python (FastAPI) + Next.js
Buena opción y muy productiva. Descartado porque:
- TS end-to-end (api + web) es más limpio.
- Hono específicamente está más optimizado para Lambda que FastAPI.
- Si más adelante quiero meter ML/data más serio, abro un servicio Python aparte.

### Alternative 3: Go + Templ
Top en performance y binaries pequeños. Descartado porque:
- Más curva en frontend (Templ es bonito pero más nicho).
- Tiempo de desarrollo del MVP más largo.
- TS gana en velocidad de iteración.

### Alternative 4: Terraform (en vez de OpenTofu)
Descartado por la licencia BSL. OpenTofu es drop-in y tiene features que HashiCorp no aceptó (state encryption nativo, etc.). Estratégicamente mejor.

## References

- [Hono docs](https://hono.dev)
- [OpenTofu vs Terraform](https://opentofu.org/docs/intro/terraform-vs-opentofu/)
- [Bedrock pricing](https://aws.amazon.com/bedrock/pricing/)
- [AWS Lambda Node.js 22 runtime](https://aws.amazon.com/blogs/compute/node-js-22-runtime-now-available-in-aws-lambda/)
