import {
  coerceArray,
  isNonEmptyString,
  isPlainObject,
  isString,
  parseJson,
  parseUrl,
} from 'trousse'
import { defaultPlatforms } from '../src/index.js'
import type { FaviconUrlRow } from '../src/types.js'
import favicons from './favicons.jsonc'
import { checkPlatforms, fetchWithFallback } from './utils.js'

// The opening bytes of PNG, GIF, WebP and JPEG as text decodes them, and an SVG root, for a host
// that labels an image with another content type.
const imageBodyRegex = /^(?:�PNG|GIF8|RIFF.{4}WEBP|�{3}|\s*(?:<\?xml[^>]*>\s*)?<svg)/s

type Sample = {
  url: string
  row: FaviconUrlRow
}

const getRowId = (platform: string, row: FaviconUrlRow): string => {
  return row.variant ? `${platform}:${row.key}:${row.variant}` : `${platform}:${row.key}`
}

// An RFC 6901 JSON Pointer read on a parsed body.
const readPointer = (document: unknown, pointer: string): unknown => {
  let value = document

  for (const token of pointer.split('/').slice(1)) {
    const name = token.replaceAll('~1', '/').replaceAll('~0', '~')

    if (!isPlainObject(value) && !Array.isArray(value)) {
      return
    }

    value = (value as Record<string, unknown>)[name]
  }

  return value
}

// A pointed field holds an image URL, or a list of images a consumer picks from, as PeerTube's
// `avatars`.
const isImageField = (value: unknown): boolean => {
  if (Array.isArray(value)) {
    return value.length > 0
  }

  return isString(value) && parseUrl(value) !== undefined
}

const checkSample = async ({ url, row }: Sample): Promise<string | undefined> => {
  try {
    const response = await fetchWithFallback(url)

    if (response.status < 200 || response.status >= 300) {
      return `HTTP ${response.status}`
    }

    if (row.key === 'api') {
      const document = parseJson(response.body)

      if (document === undefined) {
        return 'Body is no JSON'
      }

      const pointers = row.pointers ?? []

      // A row with a `value` points at a value an icon row is built from, as Steam's icon hash,
      // rather than at an image URL.
      const isField = row.value ? isNonEmptyString : isImageField

      if (!pointers.some((pointer) => isField(readPointer(document, pointer)))) {
        return `No ${row.value ?? 'image'} at ${pointers.join(', ')}`
      }

      return
    }

    if (!response.contentType.startsWith('image/') && !imageBodyRegex.test(response.body)) {
      return `Not an image: ${response.contentType || 'no content type'}`
    }
  } catch (error) {
    return error instanceof Error ? error.message : 'Unknown error'
  }
}

// A kind with no public sample holds `false` in place of its URLs, and a list holds one sample per
// row of its key, in row order.
const checkList: Record<string, Record<string, unknown>> = favicons
const samples: Record<string, Sample> = {}

for (const platform of defaultPlatforms) {
  const table = platform.favicons

  if (!table) {
    continue
  }

  const listed = Object.values(checkList).find((entries) => {
    return Object.keys(entries).some((id) => id.startsWith(`${table.platform}:`))
  })
  const counts: Record<string, number> = {}

  for (const row of table.rows) {
    const id = getRowId(table.platform, row)
    const index = counts[id] ?? 0
    const url = coerceArray(listed?.[id]).filter(isString)[index]

    counts[id] = index + 1

    if (url) {
      samples[url] = { url, row }
    }
  }
}

const platforms = Object.entries(checkList).map(([platform, kinds]): [string, Array<string>] => {
  const urls = Object.values(kinds).flatMap(coerceArray).filter(isString)

  return [platform, urls]
})

await checkPlatforms(platforms, (url) => checkSample(samples[url]))
