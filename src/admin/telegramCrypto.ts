import { TELEGRAM_CONFIG_PUBLIC_KEY } from '../telegramKeys'
import type { TelegramConfig } from '../types'

function base64ToBytes(value: string): Uint8Array {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index)
  }
  return bytes
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

export async function encryptTelegramValue(value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'spki',
    base64ToBytes(TELEGRAM_CONFIG_PUBLIC_KEY) as BufferSource,
    { name: 'RSA-OAEP', hash: 'SHA-256' },
    false,
    ['encrypt'],
  )
  const encrypted = await crypto.subtle.encrypt(
    { name: 'RSA-OAEP' },
    key,
    new TextEncoder().encode(value) as BufferSource,
  )
  return bytesToBase64(new Uint8Array(encrypted))
}

export async function encryptTelegramConfig(
  config: Pick<TelegramConfig, 'botToken' | 'chatId'>,
): Promise<TelegramConfig> {
  return {
    botToken: await encryptTelegramValue(config.botToken),
    chatId: await encryptTelegramValue(config.chatId),
  }
}
