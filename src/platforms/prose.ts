import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['prose.sh'] }

const feeds = feedRows([
  {
    key: 'discovery',
    main: 'https://prose.sh/rss',
    aliases: ['https://prose.sh/rss.atom'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/rss?tag={tag}',
    aliases: [
      '{scheme}://{host}/atom?tag={tag}',
      '{scheme}://{host}/rss.xml?tag={tag}',
      '{scheme}://{host}/feed.xml?tag={tag}',
      '{scheme}://{host}/atom.xml?tag={tag}',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/rss',
    aliases: [
      '{scheme}://{host}/atom',
      '{scheme}://{host}/rss.xml',
      '{scheme}://{host}/feed.xml',
      '{scheme}://{host}/atom.xml',
    ],
  },
])

// The apex lists the posts of every blog. A blog narrows its posts to a tag by the `tag` query.
const pages = pageRows([
  { key: 'home', main: 'https://prose.sh{/tail*}' },
  { key: 'tag', main: '{scheme}://{username}.{domain}{/tail*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{username}.{domain}{/tail*}' },
])

export const proseFeeds = defineFeedUrls('prose', feeds, {
  hosts,
  isWwwTenant: true,
  lenient: { trailingSlash: true },
})

export const prosePages = definePageUrls(pages, {
  hosts,
  isWwwTenant: true,
})

export const prose = definePlatform({
  hosts,
  feeds: proseFeeds,
  pages: prosePages,
})
