import { processContact } from '../../server/contact.mjs'

export async function handler(event) {
  let rawBody = event.body || ''
  if (event.isBase64Encoded) {
    rawBody = Buffer.from(rawBody, 'base64').toString('utf8')
  }

  const result = await processContact({
    method: event.httpMethod,
    rawBody,
    env: process.env,
  })

  return {
    statusCode: result.status,
    headers: result.headers,
    body: JSON.stringify(result.payload),
  }
}
