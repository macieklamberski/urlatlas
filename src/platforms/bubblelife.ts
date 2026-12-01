import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex, wordRegex } from '../utils/urls.js'

const hosts = { tenant: ['bubblelife.com'] }

// A library id is digits, so a word in its place is no feed of the platform. A community is named
// in letters, digits and underscores.
const checks = { id: digitsRegex, community: wordRegex }

// A community's posts feed is its first library's feed, so a feed URL reads back as a library. A
// topic feed narrows a library to one topic. The news alert row goes before the library rows,
// whose `{id}` would read its suffixed id.
const feeds = feedRows([
  { key: 'topic', main: '{scheme}://{host}/rss?c={id}&t={topic}' },
  { key: 'news-alerts', main: '{scheme}://{host}/rss?c={id},nofriends' },
  { key: 'library', main: '{scheme}://{host}/rss?c={id}' },
  { key: 'posts', main: '{scheme}://{host}/rss?c={id}' },
])

// A library page links its RSS info page in the footer only when the library exists. A community
// is served in any letter case, and its pages link it in lowercase.
const pages = pageRows([
  {
    key: 'library-rssinfo',
    main: '{scheme}://{host}/community/{community}/library/{id}/type/rssinfo',
  },
  { key: 'library', main: '{scheme}://{host}/community/{community}/library/{id}{/tail*}' },
  { key: 'community', main: '{scheme}://{host}/community/{community}{/tail*}' },
])

export const bubblelifeFeeds = defineFeedUrls('bubblelife', feeds, { hosts, checks })

export const bubblelifePages = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { valueCase: ['community'] },
  isWwwTenant: true,
})

export const bubblelife = definePlatform({
  hosts,
  feeds: bubblelifeFeeds,
  pages: bubblelifePages,
})
