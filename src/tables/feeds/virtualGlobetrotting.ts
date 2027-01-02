import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/virtualGlobetrotting.js'

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://virtualglobetrotting.com/category/{section}/{category}/rss.xml',
  },
  { key: 'country', main: '{scheme}://virtualglobetrotting.com/countries/{country}/rss.xml' },
  { key: 'state', main: '{scheme}://virtualglobetrotting.com/states/{state}/rss.xml' },
  {
    key: 'maps',
    main: '{scheme}://virtualglobetrotting.com/rss.xml',
    aliases: ['{scheme}://virtualglobetrotting.com/rss/'],
  },
  { key: 'trending-maps', main: '{scheme}://virtualglobetrotting.com/rss_trending.xml' },
  { key: 'news-maps', main: '{scheme}://virtualglobetrotting.com/rss_inthenews.xml' },
  { key: 'google-maps', main: '{scheme}://virtualglobetrotting.com/rss_gm.xml' },
  { key: 'street-view-maps', main: '{scheme}://virtualglobetrotting.com/rss_sv.xml' },
  { key: 'bing-maps', main: '{scheme}://virtualglobetrotting.com/rss_ve.xml' },
  { key: 'birds-eye-maps', main: '{scheme}://virtualglobetrotting.com/rss_bev.xml' },
  { key: 'comments', main: '{scheme}://virtualglobetrotting.com/rss_comments.xml' },
  { key: 'pics', main: '{scheme}://virtualglobetrotting.com/rss_pics.xml' },
  {
    key: 'stories',
    main: '{scheme}://virtualglobetrotting.com/rss_stories.xml',
    aliases: ['{scheme}://virtualglobetrotting.com/rss_stories.php'],
  },
  { key: 'forum', main: '{scheme}://virtualglobetrotting.com/forums.xml' },
])

// The server reads a category, a country and a state in any letter case.
export const virtualGlobetrotting = defineFeedUrls('virtual-globetrotting', feeds, {
  hosts,
  lenient: { valueCase: ['section', 'category', 'country', 'state'], trailingSlash: true },
})
