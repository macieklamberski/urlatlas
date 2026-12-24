import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/dblp.js'

// dblp.uni-trier.de is dblp's mirror and serves every path dblp.org serves. On 2026-12-07 its
// person and venue feeds held the same items as dblp.org's, and their self links and its pages'
// canonical URLs named dblp.org, so each row reads both hosts and writes dblp.org.
const feeds = feedRows([
  {
    key: 'venue',
    main: '{scheme}://dblp.org/feed/streams/{type}/{venue}.rss',
    aliases: ['{scheme}://{host}/feed/streams/{type}/{venue}.rss'],
  },
  {
    key: 'person',
    main: '{scheme}://dblp.org/pid/{group}/{personId}.rss',
    aliases: ['{scheme}://{host}/pid/{group}/{personId}.rss'],
  },
  // The new issues and volumes of every venue. `/feed/` serves the same bytes.
  {
    key: 'updates',
    main: '{scheme}://dblp.org/feed/new.rss',
    aliases: ['{scheme}://{host}/feed/new.rss', '{scheme}://{host}/feed/'],
  },
])

export const dblp = defineFeedUrls('dblp', feeds, { hosts, checks })
