import { getQueryParam, parseUrl } from 'trousse'
import type { FeedUrlTable, Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { tenants: ['bubblelife.com'] }

// A news alert feed suffixes its id with `,nofriends`.
const feedIdRegex = /^\d+(?:,nofriends)?$/i

// A community's posts feed is its first library's feed, so a feed URL reads back as a library. A
// topic feed narrows a library to one topic. The news alert row goes before the library rows,
// whose `{id}` would read its suffixed id.
const feeds = defineFeedUrls(
  'bubblelife',
  [
    { key: 'topic', main: '{scheme}://{host}/rss?c={id}&t={topic}' },
    { key: 'news-alerts', main: '{scheme}://{host}/rss?c={id},nofriends' },
    { key: 'library', main: '{scheme}://{host}/rss?c={id}' },
    { key: 'posts', main: '{scheme}://{host}/rss?c={id}' },
  ],
  { hosts },
)

const getFeedHint: FeedUrlTable['getFeedHint'] = (url) => {
  const parsedUrl = parseUrl(url)

  if (!feedIdRegex.test(getQueryParam(parsedUrl, 'c') ?? '')) {
    return
  }

  return feeds.getFeedHint(url)
}

export const bubblelife = {
  hosts,
  feeds,
  getFeedHint,
} satisfies Platform
