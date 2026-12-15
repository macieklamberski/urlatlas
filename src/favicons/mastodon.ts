import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

/** @deprecated Use the `mastodon` table of `urlatlas/icons`. */
export const mastodon = defineFaviconUrls('mastodon', favicons)
