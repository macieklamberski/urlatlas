import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['learnku.com', 'www.learnku.com'] }

const feeds = defineFeedUrls('learnku', [
  { key: 'site', main: 'https://learnku.com/feed' },
  { key: 'community', main: 'https://learnku.com/{community}/feed' },
])

export const learnku = {
  hosts,
  feeds,
} satisfies Platform
