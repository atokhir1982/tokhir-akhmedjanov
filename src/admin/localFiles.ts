const MAX_EMBEDDED_CHARS = 3_500_000

export function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Could not read the selected file.'))
    reader.readAsDataURL(file)
  })
}

export function isDataUrl(value: string): boolean {
  return value.startsWith('data:')
}

export function approximateDataUrlSize(value: string): number {
  const comma = value.indexOf(',')
  if (comma === -1) return 0
  const base64 = value.slice(comma + 1)
  return Math.floor((base64.length * 3) / 4)
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export async function imageAsDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose an image file.')
  }

  // Keep small originals untouched so PNG transparency and quality survive.
  if (file.size <= 260 * 1024) return readAsDataUrl(file)

  const source = await createImageBitmap(file)
  const maxDimension = 1500
  const scale = Math.min(1, maxDimension / Math.max(source.width, source.height))
  const width = Math.max(1, Math.round(source.width * scale))
  const height = Math.max(1, Math.round(source.height * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) {
    source.close()
    throw new Error('This browser cannot process the image.')
  }

  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, width, height)
  context.drawImage(source, 0, 0, width, height)
  source.close()

  const webp = canvas.toDataURL('image/webp', 0.82)
  const dataUrl = webp.startsWith('data:image/webp')
    ? webp
    : canvas.toDataURL('image/jpeg', 0.84)

  if (dataUrl.length > MAX_EMBEDDED_CHARS) {
    throw new Error('Image is still too large to embed. Try a smaller photo or use GitHub upload.')
  }
  return dataUrl
}

export async function fileAsDataUrl(file: File): Promise<string> {
  const dataUrl = await readAsDataUrl(file)
  if (dataUrl.length > MAX_EMBEDDED_CHARS) {
    throw new Error('File is too large to embed (about 2.6 MB limit). Use GitHub upload instead.')
  }
  return dataUrl
}
