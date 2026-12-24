import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

const feeds = feedRows([
  { key: 'responses', main: '{scheme}://www.plurk.com/p/{postId}.xml' },
  // A user page links this spelling, and the feed names the `/user/` one as its self link.
  {
    key: 'plurks',
    main: '{scheme}://www.plurk.com/{username}.xml',
    aliases: ['{scheme}://www.plurk.com/user/{username}.xml'],
  },
])

export const plurk = defineFeedUrls('plurk', feeds)
