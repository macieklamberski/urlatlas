import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([{ key: 'icon', main: '{scheme}://micro.blog/{username}/avatar.jpg' }])

/** @deprecated Use `microblog` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const microblog = defineFaviconUrls('microblog', favicons)
