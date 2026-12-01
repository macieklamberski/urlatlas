import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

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

// A third segment is an article flipped into a magazine, which has no feed and no row.
const pages = pageRows([
  { key: 'topic', main: 'https://flipboard.com/topic/{topic}' },
  {
    key: 'profile',
    main: 'https://flipboard.com/@{username}',
    aliases: [
      'https://flipboard.com/@{username}/followers',
      'https://flipboard.com/@{username}/following',
      'https://flipboard.com/@{username}/magazines',
    ],
  },
  { key: 'magazine', main: 'https://flipboard.com/@{username}/{magazine}' },
])

export const flipboardFeeds = defineFeedUrls('flipboard', feeds)

export const flipboardPages = definePageUrls(pages, { lenient: { trailingSlash: true } })

export const flipboard = definePlatform({
  hosts,
  feeds: flipboardFeeds,
  pages: flipboardPages,
})
