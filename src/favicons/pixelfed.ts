import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// An account without an uploaded avatar carries default.jpg or default.png.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://{host}{/base*}/avatars/default.{extension}' },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/accounts/lookup?acct={username}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

/** @deprecated Use the `pixelfed` table of `urlatlas/icons`. */
export const pixelfed = defineFaviconUrls('pixelfed', favicons)
