import { privateDecrypt } from 'node:crypto'

const MAX_BODY = 12_000
const TELEGRAM_API = 'https://api.telegram.org'

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function decryptTelegramValue(ciphertext, privateKey) {
  if (typeof ciphertext !== 'string' || !ciphertext || !privateKey) return ''
  try {
    return privateDecrypt(
      { key: privateKey, oaepHash: 'sha256' },
      Buffer.from(ciphertext, 'base64'),
    ).toString('utf8')
  } catch {
    return ''
  }
}

function resolveTelegramCredentials(input, env) {
  let token = clean(env.TELEGRAM_BOT_TOKEN, 300)
  let chatId = clean(env.TELEGRAM_CHAT_ID, 100)

  const privateKey = typeof env.TELEGRAM_CONFIG_PRIVATE_KEY === 'string'
    ? env.TELEGRAM_CONFIG_PRIVATE_KEY.replace(/\\n/g, '\n').trim()
    : ''

  if ((!token || !chatId) && privateKey) {
    const config = input.telegramConfig && typeof input.telegramConfig === 'object'
      ? input.telegramConfig
      : {}
    token = token || decryptTelegramValue(config.botToken, privateKey)
    chatId = chatId || decryptTelegramValue(config.chatId, privateKey)
  }

  return { token, chatId }
}

function validate(input) {
  const name = clean(input.name, 100)
  const phone = clean(input.phone, 50)
  const message = clean(input.message, 3000)
  const language = clean(input.language, 8) || 'en'
  const page = clean(input.page, 200)

  if (name.length < 2) return { error: 'Please enter your name.' }
  if (phone.replace(/\D/g, '').length < 7) return { error: 'Please enter a valid phone number.' }
  if (message.length < 5) return { error: 'Please write a short message.' }

  return { name, phone, message, language, page }
}

export async function processContact({ method, rawBody, env = {} }) {
  const headers = { 'content-type': 'application/json; charset=utf-8' }

  if (method && method.toUpperCase() !== 'POST') {
    return {
      status: 405,
      headers: { ...headers, allow: 'POST' },
      payload: { ok: false, error: 'Method not allowed.' },
    }
  }

  let input
  try {
    input = JSON.parse(typeof rawBody === 'string' ? rawBody || '{}' : JSON.stringify(rawBody ?? {}))
  } catch {
    return { status: 400, headers, payload: { ok: false, error: 'Invalid request body.' } }
  }

  if (typeof rawBody === 'string' && rawBody.length > MAX_BODY) {
    return { status: 413, headers, payload: { ok: false, error: 'Message is too long.' } }
  }

  // Honeypot: bots fill this hidden field; real visitors never see it.
  if (clean(input.website, 200)) {
    return { status: 200, headers, payload: { ok: true } }
  }

  const data = validate(input)
  if (data.error) {
    return { status: 400, headers, payload: { ok: false, error: data.error } }
  }

  const { token, chatId } = resolveTelegramCredentials(input, env)
  if (!token || !chatId) {
    return {
      status: 503,
      headers,
      payload: { ok: false, error: 'Telegram delivery is not configured yet.' },
    }
  }

  const text = [
    '<b>New message from your website</b>',
    '',
    `👤 <b>Name:</b> ${escapeHtml(data.name)}`,
    `📞 <b>Phone:</b> ${escapeHtml(data.phone)}`,
    `🌐 <b>Language:</b> ${escapeHtml(data.language.toUpperCase())}`,
    '',
    `<b>Message:</b>`,
    escapeHtml(data.message),
    '',
    `🕒 ${new Date().toISOString()}`,
    data.page ? `📄 ${escapeHtml(data.page)}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 10_000)

  try {
    const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: controller.signal,
    })

    const result = await response.json().catch(() => ({}))
    if (!response.ok || !result.ok) {
      return {
        status: 502,
        headers,
        payload: {
          ok: false,
          error: result.description || 'Telegram rejected the message. Please try again later.',
        },
      }
    }

    return { status: 200, headers, payload: { ok: true } }
  } catch {
    return {
      status: 502,
      headers,
      payload: { ok: false, error: 'Could not reach Telegram. Please try again later.' },
    }
  } finally {
    clearTimeout(timeout)
  }
}
