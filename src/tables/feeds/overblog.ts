import { parseUrl } from 'trousse'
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

export const overblog = withFeedBuildHooks(table, { url: respellTenantHost })
