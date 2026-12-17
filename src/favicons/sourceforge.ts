import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon' },
])

/** @deprecated Use the `sourceforge` table of `urlatlas/icons`. */
export const sourceforge = defineFaviconUrls('sourceforge', favicons)
