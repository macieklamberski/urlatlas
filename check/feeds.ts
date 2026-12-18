import { parseFeed } from 'feedsmith'
import * as platforms from '../src/platforms.js'
import feeds from './feeds.jsonc'
import { checkPlatforms, fetchWithFallback, getCheckedPlatforms } from './utils.js'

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

await checkPlatforms(getCheckedPlatforms(feeds, platforms), checkUrl)
