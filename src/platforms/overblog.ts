import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { getBrandDomainRegex } from '../utils/urls.js'

const hosts = {
  tenants: [getBrandDomainRegex('over-blog'), getBrandDomainRegex('overblog'), 'over.blog'],
}

const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss' }])

const pages = pageRows([{ key: 'blog', main: '{scheme}://{host}/{*}' }])

export const overblog = {
  hosts,
  feeds: defineFeedUrls('overblog', feeds, { hosts }),
  pages: definePageUrls(pages, { hosts }),
} satisfies Platform
