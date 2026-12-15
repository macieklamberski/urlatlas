import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://api.observablehq.com/user/@{owner}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

/** @deprecated Use the `observable` table of `urlatlas/icons`. */
export const observable = defineFaviconUrls('observable', favicons)
