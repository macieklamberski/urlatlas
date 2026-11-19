import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['redcircle.com', 'www.redcircle.com'] }

const feeds = defineFeedUrls('redcircle', [
  { key: 'show', main: 'https://feeds.redcircle.com/{showUuid}' },
])

export const redcircle = {
  hosts,
  feeds,
} satisfies Platform
