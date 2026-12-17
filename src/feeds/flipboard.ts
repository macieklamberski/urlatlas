import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// The tabs of a profile. Flipboard serves the profile's own feed under each, so none names a
// magazine.
const feeds = feedRows([
  {
    key: 'profile',
    main: 'https://flipboard.com/@{username}.rss',
    aliases: [
      'https://flipboard.com/@{username}/followers.rss',
      'https://flipboard.com/@{username}/following.rss',
      'https://flipboard.com/@{username}/magazines.rss',
    ],
  },
  { key: 'magazine', main: 'https://flipboard.com/@{username}/{magazine}.rss' },
  { key: 'topic', main: 'https://flipboard.com/topic/{topic}.rss' },
])

export const flipboard = defineFeedUrls('flipboard', feeds)
