import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// An instance is mounted under any path. A user page is the last segment, a post sits under it at
// `/p/{id}` and a month of history at `/h/{month}.html`. A feed URL names the user its feed is
// built from.
const pages = urlRows([
  { key: 'post', main: '{scheme}://{host}{/base*}/{user}/p/{postId}' },
  { key: 'history', main: '{scheme}://{host}{/base*}/{user}/h/{month}' },
  {
    key: 'user',
    main: '{scheme}://{host}{/base*}/{user}',
    aliases: ['{scheme}://{host}{/base*}/{user}.rss'],
  },
])

export const snac = definePageUrls(pages, { lenient: { textCase: true, trailingSlash: true } })
