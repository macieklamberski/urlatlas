import { isHostOf, isRegion, parseUrl } from 'trousse'
import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'
import { getTenantSubdomain } from '../utils/urls.js'

const hosts = ['pinterest.com', 'www.pinterest.com']
const tenantDomains = ['pinterest.com']

// A country site such as pinterest.co.uk redirects to its label on pinterest.com, uk.pinterest.com,
// which serves the same profiles and boards.
const isPinterestHost = (host: string): boolean => {
  const parsedUrl = parseUrl(`https://${host}`)

  if (!parsedUrl) {
    return false
  }

  return isHostOf(parsedUrl, hosts) || isRegion(getTenantSubdomain(parsedUrl, tenantDomains) ?? '')
}

const feeds = definePlatformFeeds(
  [
    // Before the board rows, so a pins feed never reads as a board named feed.
    {
      key: 'pinterest:pins',
      main: 'https://www.pinterest.com/{username}/feed.rss',
      aliases: ['{scheme}://{host}/{username}/feed.rss'],
    },
    {
      key: 'pinterest:board',
      main: 'https://www.pinterest.com/{username}/{board}.rss',
      aliases: ['{scheme}://{host}/{username}/{board}.rss'],
    },
  ],
  { hosts, tenantDomains, checks: { host: isPinterestHost } },
)

export const pinterest = {
  hosts,
  tenantDomains,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
