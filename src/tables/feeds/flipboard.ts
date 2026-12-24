import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// The tabs of a profile. Flipboard serves the profile's own feed under each, so none names a
// magazine.
const feeds = feedRows([
  {
    key: 'profile',
    main: '{scheme}://flipboard.com/@{username}.rss',
    aliases: [
      '{scheme}://flipboard.com/@{username}/followers.rss',
      '{scheme}://flipboard.com/@{username}/following.rss',
      '{scheme}://flipboard.com/@{username}/magazines.rss',
    ],
  },
  { key: 'magazine', main: '{scheme}://flipboard.com/@{username}/{magazine}.rss' },
  { key: 'topic', main: '{scheme}://flipboard.com/topic/{topic}.rss' },
])

export const flipboard = defineFeedUrls('flipboard', feeds)
