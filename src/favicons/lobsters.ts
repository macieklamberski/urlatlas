import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: 'https://lobste.rs/avatars/{username}-100.png' },
])

export const lobsters = /* @__PURE__ */ defineFaviconUrls('lobsters', favicons)
