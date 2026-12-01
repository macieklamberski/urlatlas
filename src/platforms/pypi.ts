import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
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
    main: 'https://pypi.org/project/{project}{/tail*}',
    checks: { project: wordDotOrHyphenRegex },
  },
  { key: 'home', main: 'https://pypi.org{/tail*}' },
])

export const pypiFeeds = defineFeedUrls('pypi', feeds)

export const pypiPages = definePageUrls(pages)

export const pypi = definePlatform({
  hosts,
  feeds: pypiFeeds,
  pages: pypiPages,
})
