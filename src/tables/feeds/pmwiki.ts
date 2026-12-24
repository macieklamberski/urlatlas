import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  {
    key: 'group-changes',
    main: '{scheme}://{host}{/base*}?n={group}.RecentChanges&action=rss',
    format: 'rss',
  },
  {
    key: 'group-changes',
    main: '{scheme}://{host}{/base*}?n={group}.RecentChanges&action=atom',
    format: 'atom',
  },
  {
    key: 'site-changes',
    main: '{scheme}://{host}{/base*}?n=Site.AllRecentChanges&action=rss',
    format: 'rss',
  },
  {
    key: 'site-changes',
    main: '{scheme}://{host}{/base*}?n=Site.AllRecentChanges&action=atom',
    format: 'atom',
  },
])

export const pmwiki = defineFeedUrls('pmwiki', feeds)
