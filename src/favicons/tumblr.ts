import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: 'https://api.tumblr.com/v2/blog/{blog}/avatar/512' },
])

export const tumblr = /* @__PURE__ */ defineFaviconUrls('tumblr', favicons)
