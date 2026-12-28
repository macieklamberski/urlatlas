import { getRegistrableDomain, getSubdomain } from 'trousse'
import { defineFeedUrls, withFeedBuildHooks } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts, isOwnDomain } from '../pages/overblog.js'

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    // The old file name, which redirects to `/rss`.
    aliases: ['{scheme}://{host}/rss-articles.xml'],
  },
])

const table = defineFeedUrls('overblog', feeds, {
  hosts,
  lenient: { tenantWww: true, trailingSlash: true },
})

const wwwPrefixRegex = /^www\./

// A dotted tenant, with or without `www` in front, redirects to its name with hyphens for dots on
// the same domain, as imam.almahdi.over-blog.com to imam-almahdi.over-blog.com.
const respellTenantHost = (url: string): string => {
  const domain = getRegistrableDomain(url)

  if (!domain || !isOwnDomain(domain)) {
    return url
  }

  const tenant = getSubdomain(url, domain)

  if (!tenant?.includes('.')) {
    return url
  }

  return url.replace(tenant, tenant.replace(wwwPrefixRegex, '').replaceAll('.', '-'))
}

export const overblog = withFeedBuildHooks(table, { url: respellTenantHost })
