import { isHostOf, isRegion, parseUrl } from 'trousse'
import type { Platform } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'
import { getTenantSubdomain } from '../utils/urls.js'

const hosts = { exact: ['pinterest.com', 'www.pinterest.com'], tenants: ['pinterest.com'] }

// A country site such as pinterest.co.uk redirects to its label on pinterest.com, uk.pinterest.com,
// which serves the same profiles and boards.
const isPinterestHost = (host: string): boolean => {
  const parsedUrl = parseUrl(`https://${host}`)

  if (!parsedUrl) {
    return false
  }

  return (
    isHostOf(parsedUrl, hosts.exact) || isRegion(getTenantSubdomain(parsedUrl, hosts.tenants) ?? '')
  )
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
  { hosts, checks: { host: isPinterestHost } },
)

export const pinterest = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
