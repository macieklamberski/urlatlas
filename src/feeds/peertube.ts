import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// An instance is known only by its headers, so its feeds are built on the page's origin and
// claimed on no host. A channel and an account each have a feed by name and the same one by id.
const feeds = feedRows([
  { key: 'channel', main: '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}' },
  { key: 'channel', main: '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}' },
  {
    key: 'channel-podcast',
    main: '{scheme}://{host}/feeds/podcast/videos.xml?videoChannelId={channelId}',
  },
  { key: 'account', main: '{scheme}://{host}/feeds/videos.xml?accountName={name}' },
  { key: 'account', main: '{scheme}://{host}/feeds/videos.xml?accountId={accountId}' },
  { key: 'instance', main: '{scheme}://{host}/feeds/videos.xml' },
])

export const peertube = defineFeedUrls('peertube', feeds)
