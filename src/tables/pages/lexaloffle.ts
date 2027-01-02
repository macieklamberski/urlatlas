import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.lexaloffle.com', 'lexaloffle.com'] }

// A thread page names no user in its URL.
const pages = urlRows([
  {
    key: 'user',
    main: '{scheme}://www.lexaloffle.com/bbs/?uid={userId}',
    aliases: ['{scheme}://www.lexaloffle.com/bbs/feed.php?uid={userId}'],
  },
  { key: 'home', main: '{scheme}://www.lexaloffle.com{/tail*}' },
])

export const lexaloffle = definePageUrls(pages, {
  hosts,
  lenient: { textCase: true, trailingSlash: true },
})
