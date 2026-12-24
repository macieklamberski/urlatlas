import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://a.fsdn.com/allura/p/{project}/icon' },
])

/** @deprecated Use `sourceforge` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const sourceforge = defineFaviconUrls('sourceforge', favicons)
