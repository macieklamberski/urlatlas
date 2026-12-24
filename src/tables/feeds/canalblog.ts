import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/canalblog.js'

const feeds = feedRows([
  {
    key: 'posts',
    main: '{scheme}://{host}/rss',
    // The old file name, which redirects to `/rss`.
    aliases: ['{scheme}://{host}/rss.xml'],
  },
])

export const canalblog = defineFeedUrls('canalblog', feeds, {
  hosts,
  lenient: { tenantWww: true, trailingSlash: true },
})
