import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([{ key: 'icon', main: 'https://a.fsdn.com/allura/p/{project}/icon' }])

export const sourceforge = /* @__PURE__ */ defineFaviconUrls('sourceforge', favicons)
