import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// A user without an avatar gets one of the numbered generic pictures.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://assets.habr.com{/release*}/img/avatars/{number}.png' },
])

/** @deprecated Use `habr` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const habr = defineFaviconUrls('habr', favicons)
