import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['exblog.jp'] }

const feedChecks = { category: digitsRegex }
const pageChecks = feedChecks

const feeds = feedRows([
  { key: 'category', main: '{scheme}://{host}/i{category}/index.xml', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}/i{category}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/i{category}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const exblog = {
  hosts,
  feeds: defineFeedUrls('exblog', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
