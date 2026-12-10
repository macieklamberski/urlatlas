import type { UrlHostCheck } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

const isBrand = getBrandDomainCheck(['over-blog', 'overblog'])

// A tenant name may hold dots, as imam.almahdi.over-blog.com, which redirects to the same path on
// imam-almahdi.over-blog.com. So every host under a tenant reads as the tenant, and the apex and
// www stay unread.
const isTenantHost: UrlHostCheck = (host) => {
  const dot = host.indexOf('.')
  const domain = host.slice(dot + 1)

  return host.slice(0, dot) !== 'www' && (isBrand(domain) || domain === 'over.blog')
}

const hosts = { tenant: [isBrand, 'over.blog'], subdomain: [isTenantHost] }

const feeds = feedRows([{ key: 'posts', main: '{scheme}://{host}/rss' }])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

export const overblog = definePlatform({
  hosts,
  feeds: defineFeedUrls('overblog', feeds, {
    hosts,
    lenient: { tenantWww: true, trailingSlash: true },
  }),
  pages: definePageUrls(pages, { hosts }),
})
