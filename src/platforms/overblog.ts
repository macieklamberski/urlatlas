import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { getBrandDomainRegex } from '../utils/urls.js'

const hosts = {
  tenants: [getBrandDomainRegex('over-blog'), getBrandDomainRegex('overblog'), 'over.blog'],
}

const feeds = defineFeedUrls('overblog', [{ key: 'posts', main: '{scheme}://{host}/rss' }], {
  hosts,
})

export const overblog = {
  hosts,
  feeds,
} satisfies Platform
