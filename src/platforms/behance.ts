import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['behance.net', 'www.behance.net'] }

const feeds = [
  { key: 'portfolio', main: 'https://www.behance.net/feeds/user?username={username}' },
  { key: 'projects', main: 'https://www.behance.net/feeds/projects' },
] as const

const pages = [] as const

export const behance = {
  hosts,
  feeds: defineFeedUrls('behance', feeds),
  pages: defineUrls(pages),
} satisfies Platform
