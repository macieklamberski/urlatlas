import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['exblog.jp'] }

// A category id is digits.
const checks = { category: digitsRegex }

const feeds = [
  { key: 'category', main: '{scheme}://{host}/i{category}/index.xml', format: 'rss' },
  { key: 'category', main: '{scheme}://{host}/i{category}/atom.xml', format: 'atom' },
  { key: 'posts', main: '{scheme}://{host}/index.xml', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
] as const

const pages = [
  { key: 'category', main: '{scheme}://{host}/i{category}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const exblog = {
  hosts,
  feeds: defineFeedUrls('exblog', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
