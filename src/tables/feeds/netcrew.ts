import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// NetCrew CMS runs on each site's own domain and is known only by its page marker, so the table
// only builds. The list id names the format, `10` for RSS 1.0 and `20` for RSS 2.0, and an install
// serves one of the two, so both are spellings of one feed.
const feeds = feedRows([
  {
    key: 'updates',
    main: '{scheme}://{host}/rss/10/list1.xml',
    aliases: ['{scheme}://{host}/rss/20/list1.xml'],
  },
])

export const netcrew = defineFeedUrls('netcrew', feeds)
