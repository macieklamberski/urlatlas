import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://api.tumblr.com/v2/blog/{blog}/avatar/512' },
])

/** @deprecated Use the `tumblr` table of `urlatlas/icons`. */
export const tumblr = defineFaviconUrls('tumblr', favicons)
