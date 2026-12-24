import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/kktix.js'

// The page links the feed with the locale its request negotiated, which changes only the feed's
// title: the entries are the same with any locale or none.
const feeds = feedRows([
  {
    key: 'events',
    main: '{scheme}://{host}/events.atom',
    aliases: ['{scheme}://{host}/events.atom?locale={locale}'],
  },
])

export const kktix = defineFeedUrls('kktix', feeds, { hosts, checks })
