import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/tumblr.js'

// `?format=rss` holds the posts as the theme renders them, `/podcast` the audio posts. Both
// answer a plain request with a browser check. `/podcast/rss` is a spelling of the podcast.
const feeds = feedRows([
  { key: 'tag', main: '{scheme}://{blog}.tumblr.com/tagged/{tag}/rss' },
  { key: 'posts', main: '{scheme}://{blog}.tumblr.com/rss' },
  { key: 'theme-posts', main: '{scheme}://{blog}.tumblr.com/?format=rss' },
  {
    key: 'podcast',
    main: '{scheme}://{blog}.tumblr.com/podcast',
    aliases: ['{scheme}://{blog}.tumblr.com/podcast/rss'],
  },
])

export const tumblr = defineFeedUrls('tumblr', feeds, {
  hosts: { tenant: hosts.tenant },
  checks,
  lenient: { trailingSlash: true },
})
