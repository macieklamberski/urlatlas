import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['pypi.org', 'www.pypi.org'] }

const feeds = defineFeedUrls('pypi', [
  { key: 'releases', main: 'https://pypi.org/rss/project/{project}/releases.xml' },
  { key: 'new-packages', main: 'https://pypi.org/rss/packages.xml' },
  { key: 'updates', main: 'https://pypi.org/rss/updates.xml' },
])

export const pypi = {
  hosts,
  feeds,
} satisfies Platform
