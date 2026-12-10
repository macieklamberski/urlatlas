import { parseUrl } from 'trousse'
import type { UrlHostCheck } from 'urlmason'
import { defineFeedUrls, withFeedBuildHooks } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { getBrandDomainCheck } from '../utils/urls.js'

const isBrand = getBrandDomainCheck(['over-blog', 'overblog'])

const isOwnDomain = (domain: string): boolean => {
  return isBrand(domain) || domain === 'over.blog'
}

// A tenant name may hold dots, as imam.almahdi.over-blog.com, which redirects to the same path on
// imam-almahdi.over-blog.com. So every host under a tenant reads as the tenant, and the apex and
// www stay unread.
const isTenantHost: UrlHostCheck = (host) => {
  const dot = host.indexOf('.')

  return host.slice(0, dot) !== 'www' && isOwnDomain(host.slice(dot + 1))
}

const hosts = { tenant: [isBrand, 'over.blog'], subdomain: [isTenantHost] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    // The old file name, which redirects to `/rss`.
    aliases: ['{scheme}://{host}/rss-articles.xml'],
  },
])

const pages = urlRows([{ key: 'blog', main: '{scheme}://{host}{/tail*}' }])

const table = defineFeedUrls('overblog', feeds, {
  hosts,
  lenient: { tenantWww: true, trailingSlash: true },
})

// A dotted tenant, with or without `www` in front, redirects to its name with hyphens for dots on
// the same domain, as imam.almahdi.over-blog.com to imam-almahdi.over-blog.com.
const respellTenantHost = (url: string): string => {
  const parsed = parseUrl(url)

  if (!parsed) {
    return url
  }

  const { hostname } = parsed
  const labels = hostname.split('.')
  const domainStart = labels.findIndex((_label, index) => {
    return index > 0 && isOwnDomain(labels.slice(index).join('.'))
  })

  if (domainStart < 2) {
    return url
  }

  const tenantLabels = labels.slice(labels[0] === 'www' ? 1 : 0, domainStart)
  const tenantHost = [tenantLabels.join('-'), ...labels.slice(domainStart)].join('.')

  return url.replace(hostname, tenantHost)
}

export const overblog = definePlatform({
  hosts,
  feeds: withFeedBuildHooks(table, { url: respellTenantHost }),
  pages: definePageUrls(pages, { hosts }),
})
