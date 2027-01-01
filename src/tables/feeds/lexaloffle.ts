import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/lexaloffle.js'

// Without a user id the address serves the posts of one user, the owner of the site, and not the
// posts of the whole board.
const feeds = feedRows([
  { key: 'user', main: '{scheme}://www.lexaloffle.com/bbs/feed.php?uid={userId}' },
])

export const lexaloffle = defineFeedUrls('lexaloffle', feeds, { hosts, checks })
