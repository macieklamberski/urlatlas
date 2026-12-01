import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['fireside.fm'] }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.fireside.fm/{slug}/rss',
    format: 'rss',
    // `/rss` on a show's own host answers 301 to its feed on feeds.fireside.fm under the same
    // slug, 3 of 3 shows probed. The host spelling builds the feed from a show page.
    aliases: ['{scheme}://{slug}.fireside.fm/rss', '{scheme}://{host}/rss'],
  },
  { key: 'podcast', main: '{scheme}://{host}/json', format: 'json' },
  { key: 'tag', main: '{scheme}://{host}/tags/{tag}/rss' },
  { key: 'blog', main: '{scheme}://{host}/articles/rss' },
])

// A tag page has a feed of the episodes with that tag.
const pages = pageRows([
  { key: 'podcast', main: '{scheme}://{slug}.{domain}/tags/{tag}' },
  { key: 'podcast', main: '{scheme}://{slug}.{domain}{/tail*}' },
])

export const firesideFeeds = defineFeedUrls('fireside', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const firesidePages = definePageUrls(pages, { hosts, lenient: { trailingSlash: true } })

export const fireside = definePlatform({
  hosts,
  feeds: firesideFeeds,
  pages: firesidePages,
})
