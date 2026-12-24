import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://api.observablehq.com/user/@{owner}',
    isBuildOnly: true,
    pointers: ['/avatar_url'],
  },
])

/** @deprecated Use `observable` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const observable = defineFaviconUrls('observable', favicons)
