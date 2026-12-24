import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/pagecord.js'

const feeds = feedRows([
  {
    key: 'tag',
    main: '{scheme}://{host}/feed.xml?tag={tag}',
    aliases: ['{scheme}://{host}/feed?tag={tag}', '{scheme}://{host}/feed.rss?tag={tag}'],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/feed.rss'],
  },
])

export const pagecord = defineFeedUrls('pagecord', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
