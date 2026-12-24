import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor={handle}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

/** @deprecated Use `bluesky` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const bluesky = defineFaviconUrls('bluesky', favicons)
