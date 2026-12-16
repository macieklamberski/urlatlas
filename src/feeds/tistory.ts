import { hosts } from '../pages/tistory.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'blog',
    main: '{scheme}://{host}/rss',
    aliases: ['{scheme}://{host}/feed', '{scheme}://{host}/index.xml'],
  },
])

export const tistory = defineFeedUrls('tistory', feeds, { hosts, lenient: { trailingSlash: true } })
