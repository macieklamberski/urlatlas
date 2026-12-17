import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// A user without an avatar gets one of the numbered generic pictures.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://assets.habr.com{/release*}/img/avatars/{number}.png' },
])

/** @deprecated Use the `habr` table of `urlatlas/icons`. */
export const habr = defineFaviconUrls('habr', favicons)
