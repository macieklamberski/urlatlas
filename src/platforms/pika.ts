import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { tenant: ['pika.page'] }

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/posts_feed',
    format: 'atom',
    aliases: ['{scheme}://{host}/posts_feed.atom', '{scheme}://{host}/feed'],
  },
  { key: 'posts', main: '{scheme}://{host}/posts_feed.rss', format: 'rss' },
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}/feed',
    format: 'atom',
    aliases: ['{scheme}://{host}/tag/{tag}/feed.atom'],
  },
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/feed.rss', format: 'rss' },
])

const pages = pageRows([
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}{/tail*}' },
  { key: 'blog', main: '{scheme}://{host}{/tail*}' },
])

export const pikaFeeds = defineFeedUrls('pika', feeds, { hosts, lenient: { trailingSlash: true } })

export const pikaPages = definePageUrls(pages, { hosts })

export const pika = definePlatform({
  hosts,
  feeds: pikaFeeds,
  pages: pikaPages,
})
