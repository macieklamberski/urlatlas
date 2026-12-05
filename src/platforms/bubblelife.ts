import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { tenant: ['bubblelife.com'] }

// A library id is digits, so a word in its place is no feed of the platform. A community is named
// in letters, digits and underscores.
const checks = { id: digitsRegex, community: wordRegex }

// A community's posts feed is its first library's feed, so a feed URL reads back as a library. A
// topic feed narrows a library to one topic. The news alert row goes before the library rows,
// whose `{id}` would read its suffixed id. The feed path and its parameter names are served in any
// letter case: `/RSS?C=` serves the bytes of `/rss?c=`.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://{host}/rss?c={id}&t={topic}' },
  { key: 'news-alerts', main: '{scheme}://{host}/rss?c={id},nofriends' },
  { key: 'library', main: '{scheme}://{host}/rss?c={id}' },
  { key: 'posts', main: '{scheme}://{host}/rss?c={id}' },
])

// A library page links its RSS info page in the footer only when the library exists. A community
// is served in any letter case, and its pages link it in lowercase.
const pages = urlRows([
  {
    key: 'library-rssinfo',
    main: '{scheme}://{host}/community/{community}/library/{id}/type/rssinfo',
  },
  { key: 'library', main: '{scheme}://{host}/community/{community}/library/{id}{/tail*}' },
  { key: 'community', main: '{scheme}://{host}/community/{community}{/tail*}' },
])

export const bubblelife = definePlatform({
  hosts,
  feeds: defineFeedUrls('bubblelife', feeds, {
    hosts,
    checks,
    lenient: { textCase: true },
  }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { valueCase: ['community'], textCase: true, trailingSlash: true },
    isWwwTenant: true,
  }),
})
