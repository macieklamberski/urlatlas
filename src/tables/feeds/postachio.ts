import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/postachio.js'

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/feed.xml',
    aliases: ['{scheme}://{host}/feed'],
  },
])

export const postachio = defineFeedUrls('postachio', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
