import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/pubDev.js'

const feeds = feedRows([
  {
    key: 'package',
    main: '{scheme}://pub.dev/api/packages/{package}/feed.atom',
    aliases: ['{scheme}://{host}/api/packages/{package}/feed.atom'],
  },
  {
    key: 'packages',
    main: '{scheme}://pub.dev/feed.atom',
    aliases: ['{scheme}://{host}/feed.atom'],
  },
])

export const pubDev = defineFeedUrls('pub-dev', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
