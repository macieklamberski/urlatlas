import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([{ key: 'icon', main: 'https://micro.blog/{username}/avatar.jpg' }])

export const microblog = /* @__PURE__ */ defineFaviconUrls('microblog', favicons)
