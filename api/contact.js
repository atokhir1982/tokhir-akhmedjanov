import { processContact } from '../server/contact.mjs'

export default async function handler(req, res) {
  const rawBody = typeof req.body === 'string' ? req.body : JSON.stringify(req.body ?? {})
  const result = await processContact({
    method: req.method,
    rawBody,
    env: process.env,
  })

  res.status(result.status)
  for (const [name, value] of Object.entries(result.headers)) {
    res.setHeader(name, value)
  }
  res.end(JSON.stringify(result.payload))
}
