import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// `/rss/hosted` leaves out the episodes a show brought in from another host.
const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://rss.listen.style/p/{show}/rss',
    aliases: ['{scheme}://listen.style/p/{show}/rss'],
  },
  {
    key: 'hosted-episodes',
    main: '{scheme}://listen.style/p/{show}/rss/hosted',
    aliases: ['{scheme}://rss.listen.style/p/{show}/rss/hosted'],
  },
])

export const listenStyle = defineFeedUrls('listen-style', feeds, {
  lenient: { trailingSlash: true, valueCase: ['show'] },
})
