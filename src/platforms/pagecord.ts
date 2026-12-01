import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['pagecord.com'] }

const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/feed.rss'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/feed.xml?tag={tag}',
    aliases: ['{scheme}://{host}/feed?tag={tag}', '{scheme}://{host}/feed.rss?tag={tag}'],
  },
])

// A page filtered by `?tag=` links the feed under the same filter.
const pages = pageRows([
  { key: 'tag', main: '{scheme}://{host}{/tail*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const pagecordFeeds = defineFeedUrls('pagecord', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const pagecordPages = definePageUrls(pages, { hosts })

export const pagecord = definePlatform({
  hosts,
  feeds: pagecordFeeds,
  pages: pagecordPages,
})
