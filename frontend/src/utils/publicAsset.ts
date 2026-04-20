const SAFE_PUBLIC_ASSET_PREFIX = '/__safe_assets__/'
const NON_ASCII_PATH_PATTERN = /[^\x20-\x7E]/

function toHex(input: string) {
  return Array.from(new TextEncoder().encode(input), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export function publicAsset(path: string) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  if (!NON_ASCII_PATH_PATTERN.test(normalizedPath)) {
    return encodeURI(`.${normalizedPath}`)
  }

  const extensionIndex = normalizedPath.lastIndexOf('.')
  const extension = extensionIndex >= 0 ? normalizedPath.slice(extensionIndex) : ''
  const aliasName = `${toHex(normalizedPath.slice(1))}${extension}`

  return `${SAFE_PUBLIC_ASSET_PREFIX}${aliasName}`
}
