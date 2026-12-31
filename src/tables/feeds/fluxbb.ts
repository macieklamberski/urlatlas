import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A board is self-hosted on any domain, so the table only builds its feeds. PunBB serves
// `extern.php` too, and its URL schemes link the same feeds as folders or as files.
const feeds = feedRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&fid={forumId}&type=atom',
    aliases: [
      '{scheme}://{host}{/base*}/feed/atom/forum/{forumId}/',
      '{scheme}://{host}{/base*}/feed-atom-forum{forumId}.xml',
    ],
    format: 'atom',
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&fid={forumId}&type=rss',
    aliases: [
      '{scheme}://{host}{/base*}/feed/rss/forum/{forumId}/',
      '{scheme}://{host}{/base*}/feed-rss-forum{forumId}.xml',
    ],
    format: 'rss',
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&tid={topicId}&type=atom',
    aliases: [
      '{scheme}://{host}{/base*}/feed/atom/topic/{topicId}/',
      '{scheme}://{host}{/base*}/feed-atom-topic{topicId}.xml',
    ],
    format: 'atom',
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&tid={topicId}&type=rss',
    aliases: [
      '{scheme}://{host}{/base*}/feed/rss/topic/{topicId}/',
      '{scheme}://{host}{/base*}/feed-rss-topic{topicId}.xml',
    ],
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&type=rss',
    aliases: ['{scheme}://{host}{/base*}/feed/rss/', '{scheme}://{host}{/base*}/feed-rss.xml'],
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&type=atom',
    aliases: ['{scheme}://{host}{/base*}/feed/atom/', '{scheme}://{host}{/base*}/feed-atom.xml'],
    format: 'atom',
  },
])

export const fluxbb = defineFeedUrls('fluxbb', feeds, { lenient: { trailingSlash: true } })
