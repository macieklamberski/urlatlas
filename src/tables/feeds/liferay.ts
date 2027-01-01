import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A portal runs on its own domain, so its feeds are built here but not claimed. Each feed follows
// the page its portlet sits on, and an admin picks whether it is Atom or RSS. A visitor with no
// cookie is given links that carry a session id.
const feeds = feedRows([
  {
    key: 'blogs',
    main: '{scheme}://{host}{/page*}/-/blogs/rss',
    aliases: ['{scheme}://{host}{/page*}/-/blogs/rss;jsessionid={sessionId}'],
  },
  {
    key: 'asset-publisher',
    main: '{scheme}://{host}{/page*}/-/asset_publisher/{instanceId}/rss',
    aliases: [
      '{scheme}://{host}{/page*}/-/asset_publisher/{instanceId}/rss;jsessionid={sessionId}',
    ],
  },
])

export const liferay = defineFeedUrls('liferay', feeds, { lenient: { trailingSlash: true } })
