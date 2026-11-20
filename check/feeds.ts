import { parseFeed } from 'feedsmith'
import { coerceArray, isString } from 'trousse'
import feeds from './feeds.jsonc'
import { checkPlatforms, fetchWithFallback } from './utils.js'

const checkUrl = async (url: string) => {
  try {
    const response = await fetchWithFallback(url)

    if (response.status < 200 || response.status >= 300) {
      return `HTTP ${response.status}`
    }

    parseFeed(response.body)
  } catch (error) {
    return error instanceof Error ? error.message : 'Unknown error'
  }
}

// A kind with no public sample holds `{ "skip": reason }` in place of its URLs.
const checkList: Record<string, Record<string, unknown>> = feeds
const platforms = Object.entries(checkList).map(([platform, kinds]): [string, Array<string>] => {
  const urls = Object.values(kinds).flatMap(coerceArray).filter(isString)

  return [platform, urls]
})

await checkPlatforms(platforms, checkUrl)
