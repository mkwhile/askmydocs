import { Hono } from 'hono'
import { logger } from 'hono/logger'

const app = new Hono()

app.use('*', logger())

app.get('/health', (c) => c.json({ status: 'ok', service: 'askmydocs-api' }))

app.get('/', (c) => c.text('AskMyDocs API'))

// TODO (día 12): POST /documents — generate presigned S3 URL
// TODO (día 17): GET /documents — list documents
// TODO (día 19): pipeline: S3 → SQS → Lambda → DynamoDB
// TODO (día 26): POST /chat — RAG endpoint

export default app

// Local dev: tsx watch src/index.ts
if (import.meta.url === `file://${process.argv[1]}`) {
  const { serve } = await import('@hono/node-server' as any)
  serve({ fetch: app.fetch, port: 3000 }, (info: any) => {
    console.log(`API listening on http://localhost:${info.port}`)
  })
}
