import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['flipboard.com', 'www.flipboard.com'] }

// A third segment is an article flipped into a magazine, which has no feed and no row.
const pages = urlRows([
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

export const flipboard = definePageUrls(pages, { lenient: { trailingSlash: true, textCase: true } })
