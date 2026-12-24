import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/pika.js'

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

export const pika = defineFeedUrls('pika', feeds, { hosts, lenient: { trailingSlash: true } })
