import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { wordDotOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['pypi.org', 'www.pypi.org'] }

const feeds = feedRows([
  { key: 'releases', main: 'https://pypi.org/rss/project/{project}/releases.xml' },
  { key: 'new-packages', main: 'https://pypi.org/rss/packages.xml' },
  { key: 'updates', main: 'https://pypi.org/rss/updates.xml' },
])

// A project name is letters, digits, dots, underscores and hyphens.
const pages = pageRows([
  {
    key: 'project',
    main: 'https://pypi.org/project/{project}/{*}',
    checks: { project: wordDotOrHyphenRegex },
  },
  { key: 'home', main: 'https://pypi.org/{*}' },
])

export const pypi = {
  hosts,
  feeds: defineFeedUrls('pypi', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
