import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

/** @deprecated Use `mastodon` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const mastodon = defineFaviconUrls('mastodon', favicons)
