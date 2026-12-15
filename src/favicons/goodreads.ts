import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// An avatar carries a size token before its file name, and p8 is the largest. A user without a
// photo gets a silhouette under /nophoto/.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://s.gr-assets.com/assets/nophoto{/path*}' },
  {
    key: 'icon',
    main: 'https://images.gr-assets.com/users/{stamp}p8/{file}',
    aliases: ['https://images.gr-assets.com/users/{stamp}p{size}/{file}'],
    checks: { stamp: digitsRegex },
  },
])

/** @deprecated Use the `goodreads` table of `urlatlas/icons`. */
export const goodreads = defineFaviconUrls('goodreads', favicons)
