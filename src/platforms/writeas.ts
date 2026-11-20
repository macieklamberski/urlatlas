import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['write.as', 'www.write.as'] }

const feeds = defineFeedUrls('writeas', [
  { key: 'tag', main: 'https://write.as/{username}/tag:{tag}/feed/' },
  { key: 'blog', main: 'https://write.as/{username}/feed/' },
])

export const writeas = {
  hosts,
  feeds,
} satisfies Platform
