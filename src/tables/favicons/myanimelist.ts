import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// A user without an avatar gets no image under this path.
// A profile without an uploaded image shows a question mark, at 23 and 50 pixels.
const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://cdn.myanimelist.net/s/common/userimages/{image}{?s}' },
  { key: 'placeholder', main: '{scheme}://cdn.myanimelist.net/images/questionmark_{size}.gif' },
])

/** @deprecated Use `myanimelist` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const myanimelist = defineFaviconUrls('myanimelist', favicons)
