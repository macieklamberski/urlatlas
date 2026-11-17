import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['bubblelife.com'] }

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
  // A library id is digits, so a word in its place is no feed of the platform.
  { hosts, checks: { id: (value) => digitsRegex.test(value) } },
)

export const bubblelife = {
  hosts,
  feeds,
  getFeedHint: feeds.getFeedHint,
} satisfies Platform
