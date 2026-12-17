import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

// A third segment is an article flipped into a magazine, which has no feed and no row.
const pages = urlRows([
  { key: 'topic', main: '{scheme}://flipboard.com/topic/{topic}' },
  {
    key: 'profile',
    main: '{scheme}://flipboard.com/@{username}',
    aliases: [
      '{scheme}://flipboard.com/@{username}/followers',
      '{scheme}://flipboard.com/@{username}/following',
      '{scheme}://flipboard.com/@{username}/magazines',
    ],
  },
  { key: 'magazine', main: '{scheme}://flipboard.com/@{username}/{magazine}' },
])

export const flipboard = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
