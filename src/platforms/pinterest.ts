import { isHostOf, isRegion, parseUrl } from 'trousse'
import type { Platform, PlatformFeedTable } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'
import { getTenantSubdomain } from '../utils/urls.js'

const hosts = ['pinterest.com', 'www.pinterest.com']
const tenantDomains = ['pinterest.com']

const feeds = definePlatformFeeds(
  [
    // Before the board rows, so a pins feed never reads as a board named feed.
    { key: 'pinterest:pins', template: 'https://www.pinterest.com/{username}/feed.rss' },
    { key: 'pinterest:pins', template: '{scheme}://{host}/{username}/feed.rss', isAlias: true },
    { key: 'pinterest:board', template: 'https://www.pinterest.com/{username}/{board}.rss' },
    { key: 'pinterest:board', template: '{scheme}://{host}/{username}/{board}.rss', isAlias: true },
  ],
  { hosts, tenantDomains },
)

// A country site such as pinterest.co.uk redirects to its label on pinterest.com, uk.pinterest.com,
// which serves the same profiles and boards.
const isPinterestHost = (parsedUrl: URL): boolean => {
  return isHostOf(parsedUrl, hosts) || isRegion(getTenantSubdomain(parsedUrl, tenantDomains) ?? '')
}

const getFeedHint: PlatformFeedTable['getFeedHint'] = (url) => {
  const parsedUrl = parseUrl(url)

  if (!parsedUrl || !isPinterestHost(parsedUrl)) {
    return
  }

  return feeds.getFeedHint(url)
}

export const pinterest = {
  hosts,
  tenantDomains,
  feeds,
  getFeedHint,
} satisfies Platform
