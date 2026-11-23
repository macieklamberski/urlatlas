import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['blog.jp', 'doorblog.jp', 'ldblog.jp', 'livedoor.biz'] }

// A category id is digits.
const checks = { category: digitsRegex }

const feeds = [
  {
    key: 'category',
    main: '{scheme}://{host}/archives/cat_{category}.xml',
    format: 'rdf',
  },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
] as const

const pages = [
  { key: 'category', main: '{scheme}://{host}/archives/cat_{category}.html' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const livedoorBlog = {
  hosts,
  feeds: defineFeedUrls('livedoor-blog', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
