import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/microblog.js'

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://{host}/categories/{category}/feed.xml',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/categories/{category}/feed.json',
    format: 'json',
  },
  { key: 'archive', main: '{scheme}://{host}/archive/index.json' },
  { key: 'photos', main: '{scheme}://{host}/photos/index.json' },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    format: 'rss',
    aliases: [
      // replies.xml redirects to feed.xml, so a stored one is the posts feed.
      '{scheme}://{host}/replies.xml',
    ],
  },
  { key: 'posts', main: '{scheme}://{host}/feed.json', format: 'json' },
  { key: 'podcast', main: '{scheme}://{host}/podcast.xml', format: 'rss' },
  { key: 'podcast', main: '{scheme}://{host}/podcast.json', format: 'json' },
])

export const microblog = defineFeedUrls('microblog', feeds, { hosts })
