import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// A user without an avatar gets a generic image.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://s.pinimg.com/images/user/default_{size}.png' },
])

/** @deprecated Use `pinterest` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const pinterest = defineFaviconUrls('pinterest', favicons)
