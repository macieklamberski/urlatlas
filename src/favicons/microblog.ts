import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([{ key: 'icon', main: '{scheme}://micro.blog/{username}/avatar.jpg' }])

/** @deprecated Use the `microblog` table of `urlatlas/icons`. */
export const microblog = defineFaviconUrls('microblog', favicons)
