import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// An instance is known only by its headers, so its feeds are built on the page's origin and
// claimed on no host. A video feed takes its format as the file extension. Behind `.xml`, `format`
// picks Atom alone, and `json` or `json1` there serves RSS. The podcast feed is RSS alone. A
// channel and an account each have a feed by name and by ID, and the build prefers the name.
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
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=xml',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=json',
      '{scheme}://{host}/feeds/videos.xml?videoChannelName={name}&format=json1',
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
    aliases: ['{scheme}://{host}/feeds/videos.json1?videoChannelName={name}'],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/feeds/videos.rss?videoChannelId={channelId}',
      '{scheme}://{host}/feeds/videos.rss2?videoChannelId={channelId}',
      '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}&format=rss',
      '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}&format=rss2',
      '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}&format=xml',
      '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}&format=json',
      '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}&format=json1',
    ],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/feeds/videos.atom?videoChannelId={channelId}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/feeds/videos.atom1?videoChannelId={channelId}',
      '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}&format=atom',
      '{scheme}://{host}/feeds/videos.xml?videoChannelId={channelId}&format=atom1',
    ],
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/feeds/videos.json?videoChannelId={channelId}',
    format: 'json',
    aliases: ['{scheme}://{host}/feeds/videos.json1?videoChannelId={channelId}'],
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
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=xml',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=json',
      '{scheme}://{host}/feeds/videos.xml?accountName={name}&format=json1',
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
    aliases: ['{scheme}://{host}/feeds/videos.json1?accountName={name}'],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/feeds/videos.xml?accountId={accountId}',
    format: 'rss',
    aliases: [
      '{scheme}://{host}/feeds/videos.rss?accountId={accountId}',
      '{scheme}://{host}/feeds/videos.rss2?accountId={accountId}',
      '{scheme}://{host}/feeds/videos.xml?accountId={accountId}&format=rss',
      '{scheme}://{host}/feeds/videos.xml?accountId={accountId}&format=rss2',
      '{scheme}://{host}/feeds/videos.xml?accountId={accountId}&format=xml',
      '{scheme}://{host}/feeds/videos.xml?accountId={accountId}&format=json',
      '{scheme}://{host}/feeds/videos.xml?accountId={accountId}&format=json1',
    ],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/feeds/videos.atom?accountId={accountId}',
    format: 'atom',
    aliases: [
      '{scheme}://{host}/feeds/videos.atom1?accountId={accountId}',
      '{scheme}://{host}/feeds/videos.xml?accountId={accountId}&format=atom',
      '{scheme}://{host}/feeds/videos.xml?accountId={accountId}&format=atom1',
    ],
  },
  {
    key: 'account',
    main: '{scheme}://{host}/feeds/videos.json?accountId={accountId}',
    format: 'json',
    aliases: ['{scheme}://{host}/feeds/videos.json1?accountId={accountId}'],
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
      '{scheme}://{host}/feeds/videos.xml?format=xml',
      '{scheme}://{host}/feeds/videos.xml?format=json',
      '{scheme}://{host}/feeds/videos.xml?format=json1',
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
    aliases: ['{scheme}://{host}/feeds/videos.json1'],
  },
])

export const peertube = defineFeedUrls('peertube', feeds)
