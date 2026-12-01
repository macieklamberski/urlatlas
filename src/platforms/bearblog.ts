import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['bearblog.dev'] }

const feeds = feedRows([
  { key: 'discover', main: 'https://bearblog.dev/discover/feed/', format: 'atom' },
  {
    key: 'discover',
    main: 'https://bearblog.dev/discover/feed/?type=rss',
    format: 'rss',
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/feed/?q={tag}',
    format: 'atom',
    aliases: [
      // A tag feed answers under these paths of the posts feed too, which the page does not link.
      '{scheme}://{host}/atom/?q={tag}',
      '{scheme}://{host}/atom.xml?q={tag}',
      '{scheme}://{host}/feed.xml?q={tag}',
      '{scheme}://{host}/index.xml?q={tag}',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/feed/?type=rss&q={tag}',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss/?q={tag}', '{scheme}://{host}/rss.xml?q={tag}'],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed/',
    format: 'atom',
    aliases: [
      // Every blog serves the same two feeds under these paths too, which the page does not link.
      '{scheme}://{host}/atom/',
      '{scheme}://{host}/atom.xml',
      '{scheme}://{host}/feed.xml',
      '{scheme}://{host}/index.xml',
    ],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed/?type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss/', '{scheme}://{host}/rss.xml'],
  },
])

// The apex shows the trending posts of every blog. A blog narrows its posts to a tag by `q`.
const pages = pageRows([
  { key: 'discover', main: 'https://bearblog.dev{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}?q={tag}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const bearblogFeeds = defineFeedUrls('bearblog', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})

export const bearblogPages = definePageUrls(pages, { hosts })

export const bearblog = definePlatform({
  hosts,
  feeds: bearblogFeeds,
  pages: bearblogPages,
})
