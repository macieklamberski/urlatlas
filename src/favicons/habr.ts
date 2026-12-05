import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// A user without an avatar gets one of the numbered generic pictures.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://assets.habr.com{/release*}/img/avatars/{number}.png' },
])

export const habr = /* @__PURE__ */ defineFaviconUrls('habr', favicons)
