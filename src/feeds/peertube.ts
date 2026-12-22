import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// An instance is known only by its headers, so its feeds are built on the page's origin and
// claimed on no host.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}' },
  {
    key: 'channel-podcast',
    main: '{scheme}://{host}/feeds/podcast/videos.xml?videoChannelId={channelId}',
  },
  { key: 'account', main: '{scheme}://{host}/feeds/videos.xml?accountName={name}' },
  { key: 'instance', main: '{scheme}://{host}/feeds/videos.xml' },
])

export const peertube = defineFeedUrls('peertube', feeds)
