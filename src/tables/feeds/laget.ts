import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/laget.js'

// A club on its own domain is known only by its markers, so its feed is built but not claimed.
const feeds = feedRows([
  { key: 'news', main: '{scheme}://www.laget.se/{team}/Home/NewsRss' },
  { key: 'news', main: '{scheme}://{host}/Home/NewsRss', isBuildOnly: true },
])

export const laget = defineFeedUrls('laget', feeds, { hosts: { exact: hosts.exact }, checks })
