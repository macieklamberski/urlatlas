import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// A board is self-hosted on any domain, so the table only builds its feeds.
const feeds = feedRows([
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&fid={forumId}&type=atom',
    format: 'atom',
  },
  {
    key: 'forum',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&fid={forumId}&type=rss',
    format: 'rss',
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&tid={topicId}&type=atom',
    format: 'atom',
  },
  {
    key: 'topic',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&tid={topicId}&type=rss',
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&type=rss',
    format: 'rss',
  },
  {
    key: 'posts',
    main: '{scheme}://{host}{/base*}/extern.php?action=feed&type=atom',
    format: 'atom',
  },
])

export const fluxbb = defineFeedUrls('fluxbb', feeds)
