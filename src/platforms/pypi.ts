import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { wordDotOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['pypi.org', 'www.pypi.org'] }

const feeds = [
  { key: 'releases', main: 'https://pypi.org/rss/project/{project}/releases.xml' },
  { key: 'new-packages', main: 'https://pypi.org/rss/packages.xml' },
  { key: 'updates', main: 'https://pypi.org/rss/updates.xml' },
] as const

// A project name is letters, digits, dots, underscores and hyphens.
const pages = [
  {
    key: 'project',
    main: 'https://pypi.org/project/{project}/{*}',
    checks: { project: wordDotOrHyphenRegex },
  },
  { key: 'home', main: 'https://pypi.org/{*}' },
] as const

export const pypi = {
  hosts,
  feeds: defineFeedUrls('pypi', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
