import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { getBrandDomainRegex } from '../utils/urls.js'

const hosts = {
  tenants: [getBrandDomainRegex('over-blog'), getBrandDomainRegex('overblog'), 'over.blog'],
}

const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss' }])

const pages = pageRows([])

export const overblog = {
  hosts,
  feeds: defineFeedUrls('overblog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
