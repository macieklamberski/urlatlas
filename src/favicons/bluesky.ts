import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor={handle}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const bluesky = /* @__PURE__ */ defineFaviconUrls('bluesky', favicons)
