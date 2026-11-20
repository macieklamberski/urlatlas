import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { getBrandDomainRegex } from '../utils/urls.js'

const hosts = {
  tenants: [getBrandDomainRegex('over-blog'), getBrandDomainRegex('overblog'), 'over.blog'],
}

const feeds = [{ key: 'posts', main: '{scheme}://{host}/rss' }] as const

const pages = [] as const

export const overblog = {
  hosts,
  feeds: defineFeedUrls('overblog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts }),
} satisfies Platform
