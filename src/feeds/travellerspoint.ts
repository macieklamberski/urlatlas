import { hosts } from '../pages/travellerspoint.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/atom.xml',
    aliases: ['{scheme}://{host}/rss.xml'],
  },
])

export const travellerspoint = defineFeedUrls('travellerspoint', feeds, { hosts })
