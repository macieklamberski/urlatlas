import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

// A third segment is an article flipped into a magazine, which has no feed and no row. Each
// feed URL reads as the page of what it follows.
const pages = urlRows([
  {
    key: 'topic',
    main: '{scheme}://flipboard.com/topic/{topic}',
    aliases: ['{scheme}://flipboard.com/topic/{topic}.rss'],
  },
  {
    key: 'profile',
    main: '{scheme}://flipboard.com/@{username}',
    aliases: [
      '{scheme}://flipboard.com/@{username}/followers',
      '{scheme}://flipboard.com/@{username}/following',
      '{scheme}://flipboard.com/@{username}/magazines',
      '{scheme}://flipboard.com/@{username}.rss',
      '{scheme}://flipboard.com/@{username}/followers.rss',
      '{scheme}://flipboard.com/@{username}/following.rss',
      '{scheme}://flipboard.com/@{username}/magazines.rss',
    ],
  },
  {
    key: 'magazine',
    main: '{scheme}://flipboard.com/@{username}/{magazine}',
    aliases: ['{scheme}://flipboard.com/@{username}/{magazine}.rss'],
  },
])

export const flipboard = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
