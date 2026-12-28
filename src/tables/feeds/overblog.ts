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
  // An own domain has three labels at most, and a trailing dot adds an empty one.
  const firstStart = Math.max(1, labels.length - 4)
  const domainStart = labels.findIndex((_label, index) => {
    return index >= firstStart && isOwnDomain(labels.slice(index).join('.'))
  })

  if (domainStart < 2) {
    return url
  }

  const tenantLabels = labels.slice(labels[0] === 'www' ? 1 : 0, domainStart)
  const tenantHost = [tenantLabels.join('-'), ...labels.slice(domainStart)].join('.')

  return url.replace(hostname, tenantHost)
}

export const overblog = withFeedBuildHooks(table, { url: respellTenantHost })
