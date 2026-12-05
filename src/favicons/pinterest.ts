import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// A user without an avatar gets a generic image.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://s.pinimg.com/images/user/default_{size}.png' },
])

export const pinterest = /* @__PURE__ */ defineFaviconUrls('pinterest', favicons)
