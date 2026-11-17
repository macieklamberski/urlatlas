import { getQueryParam, parseUrl } from 'trousse'
import type { Platform, PlatformFeedTable } from '../types.js'
import { definePlatformFeeds } from '../utils/feeds.js'

const tenantDomains = ['bubblelife.com']

// A news alert feed suffixes its id with `,nofriends`.
const feedIdRegex = /^\d+(?:,nofriends)?$/i

// A community's posts feed is its first library's feed, so a feed URL reads back as a library. A
// topic feed narrows a library to one topic. The news alert row goes before the library rows,
// whose `{id}` would read its suffixed id.
const feeds = definePlatformFeeds(
  [
    { key: 'bubblelife:topic', template: '{scheme}://{host}/rss?c={id}&t={topic}' },
    { key: 'bubblelife:news-alerts', template: '{scheme}://{host}/rss?c={id},nofriends' },
    { key: 'bubblelife:library', template: '{scheme}://{host}/rss?c={id}' },
    { key: 'bubblelife:posts', template: '{scheme}://{host}/rss?c={id}' },
  ],
  { tenantDomains },
)

const getFeedHint: PlatformFeedTable['getFeedHint'] = (url) => {
  const parsedUrl = parseUrl(url)

  if (!feedIdRegex.test(getQueryParam(parsedUrl, 'c') ?? '')) {
    return
  }

  return feeds.getFeedHint(url)
}

export const bubblelife = {
  tenantDomains,
  feeds,
  getFeedHint,
} satisfies Platform
