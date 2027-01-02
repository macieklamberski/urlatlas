import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/podpoint.js'

const feeds = feedRows([
  {
    key: 'podcast',
    main: '{scheme}://podpoint.com/feed/{podcastId}',
    aliases: [
      '{scheme}://{host}/feed/{podcastId}',
      '{scheme}://{host}/feed/{podcastId}/audio',
      '{scheme}://{host}/index.php/feed/{podcastId}',
    ],
  },
])

export const podpoint = defineFeedUrls('podpoint', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
