import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// A user without an avatar gets no image under this path.
// A profile without an uploaded image shows a question mark, at 23 and 50 pixels.
const favicons = faviconRows([
  { key: 'icon', main: 'https://cdn.myanimelist.net/s/common/userimages/{image}{?s}' },
  { key: 'placeholder', main: 'https://cdn.myanimelist.net/images/questionmark_{size}.gif' },
])

/** @deprecated Use the `myanimelist` table of `urlatlas/icons`. */
export const myanimelist = defineFaviconUrls('myanimelist', favicons)
