import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['pypi.org', 'www.pypi.org'] }

const feeds = [
  { key: 'releases', main: 'https://pypi.org/rss/project/{project}/releases.xml' },
  { key: 'new-packages', main: 'https://pypi.org/rss/packages.xml' },
  { key: 'updates', main: 'https://pypi.org/rss/updates.xml' },
] as const

const pages = [] as const

export const pypi = {
  hosts,
  feeds: defineFeedUrls('pypi', feeds),
  pages: defineUrls(pages),
} satisfies Platform
