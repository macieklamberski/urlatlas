import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['www.ximalaya.com', 'ximalaya.com'] }

// An album id is digits.
const isDigits = (value: string): boolean => digitsRegex.test(value)

const feeds = defineFeedUrls(
  'ximalaya',
  [{ key: 'album', main: 'https://www.ximalaya.com/album/{albumId}.xml' }],
  { checks: { albumId: isDigits } },
)

export const ximalaya = {
  hosts,
  feeds,
} satisfies Platform
