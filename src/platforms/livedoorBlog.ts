import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['blog.jp', 'doorblog.jp', 'ldblog.jp', 'livedoor.biz'] }

// A category id is digits.
const checks = { category: digitsRegex }

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}/archives/cat_{category}.xml',
    format: 'rdf',
  },
  { key: 'posts', main: '{scheme}://{host}/index.rdf', format: 'rdf' },
  { key: 'posts', main: '{scheme}://{host}/atom.xml', format: 'atom' },
])

const pages = pageRows([
  { key: 'category', main: '{scheme}://{blog}.{domain}/archives/cat_{category}.html' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}/{*}' },
])

export const livedoorBlog = {
  hosts,
  feeds: defineFeedUrls('livedoor-blog', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
