import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/leaflet.js'

const feeds = feedRows([
  { key: 'publication', main: '{scheme}://{host}/rss', format: 'rss' },
  { key: 'publication', main: '{scheme}://{host}/atom', format: 'atom' },
  { key: 'publication', main: '{scheme}://{host}/json', format: 'json' },
  {
    key: 'publication',
    main: '{scheme}://leaflet.pub/lish/{did}/{publicationId}/rss',
    format: 'rss',
  },
  {
    key: 'publication',
    main: '{scheme}://leaflet.pub/lish/{did}/{publicationId}/atom',
    format: 'atom',
  },
  {
    key: 'publication',
    main: '{scheme}://leaflet.pub/lish/{did}/{publicationId}/json',
    format: 'json',
  },
])

export const leaflet = defineFeedUrls('leaflet', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})
