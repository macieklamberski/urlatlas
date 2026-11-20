import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['behance.net', 'www.behance.net'] }

const feeds = defineFeedUrls('behance', [
  { key: 'portfolio', main: 'https://www.behance.net/feeds/user?username={username}' },
  { key: 'projects', main: 'https://www.behance.net/feeds/projects' },
])

export const behance = {
  hosts,
  feeds,
} satisfies Platform
