import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { isUsername } from '../pages/vimeo.js'

const feedChecks = { albumId: digitsRegex, username: isUsername }

const feeds = feedRows([
  { key: 'channel', main: '{scheme}://vimeo.com/channels/{channel}/videos/rss' },
  { key: 'group', main: '{scheme}://vimeo.com/groups/{group}/videos/rss' },
  { key: 'album', main: '{scheme}://vimeo.com/album/{albumId}/rss' },
  { key: 'likes', main: '{scheme}://vimeo.com/{username}/likes/rss' },
  {
    key: 'videos',
    main: '{scheme}://vimeo.com/{username}/videos/rss',
    aliases: ['{scheme}://vimeo.com/{username}/videos/all/rss'],
  },
  // The videos of other users that credit the user.
  { key: 'appearances', main: '{scheme}://vimeo.com/{username}/videos/appears/rss' },
])

export const vimeo = defineFeedUrls('vimeo', feeds, { checks: feedChecks })
