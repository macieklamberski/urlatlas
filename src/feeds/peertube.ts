import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// An instance is known only by its headers, so its feeds are built on the page's origin and
// claimed on no host. A video feed takes its format as the file extension or in `format`, and the
// podcast feed is RSS alone.
const feeds = feedRows([
  {
    key: 'channel',
    main: '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/feeds/videos.rss?videoChannelName={name}',
      '{scheme}://{host}/feeds/videos.rss2?videoChannelName={name}',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=rss',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=rss2',
    ],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/feeds/videos.atom?videoChannelName={name}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/feeds/videos.atom1?videoChannelName={name}',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=atom',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=atom1',
    ],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/feeds/videos.json?videoChannelName={name}',
    format: 'json',
    aliases: [
      '{scheme}://{host}/feeds/videos.json1?videoChannelName={name}',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=json',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=json1',
    ],
  },
  {
    key: 'channel-podcast',
    main: '{scheme}://{host}/feeds/podcast/videos.xml?videoChannelId={channelId}',
  },
  {
    key: 'account',
    main: '{scheme}://{host}/feeds/videos.xml?accountName={name}',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/feeds/videos.rss?accountName={name}',
      '{scheme}://{host}/feeds/videos.rss2?accountName={name}',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=rss',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=rss2',
    ],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/feeds/videos.atom?accountName={name}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/feeds/videos.atom1?accountName={name}',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=atom',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=atom1',
    ],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/feeds/videos.json?accountName={name}',
    format: 'json',
    aliases: [
      '{scheme}://{host}/feeds/videos.json1?accountName={name}',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=json',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=json1',
    ],
  },
  {
    key: 'instance',
    main: '{scheme}://{host}/feeds/videos.xml',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/feeds/videos.rss',
      '{scheme}://{host}/feeds/videos.rss2',
      '{scheme}://{host}/feeds/videos.xml?format=rss',
      '{scheme}://{host}/feeds/videos.xml?format=rss2',
    ],
  },
  {
    key: 'instance',
    main: '{scheme}://{host}/feeds/videos.atom',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/feeds/videos.atom1',
      '{scheme}://{host}/feeds/videos.xml?format=atom',
      '{scheme}://{host}/feeds/videos.xml?format=atom1',
    ],
  },
  {
    key: 'instance',
    main: '{scheme}://{host}/feeds/videos.json',
    format: 'json',
    aliases: [
      '{scheme}://{host}/feeds/videos.json1',
      '{scheme}://{host}/feeds/videos.xml?format=json',
      '{scheme}://{host}/feeds/videos.xml?format=json1',
    ],
  },
])

export const peertube = defineFeedUrls('peertube', feeds)
