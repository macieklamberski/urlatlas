import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://lobste.rs/avatars/{username}-100.png' },
])

/** @deprecated Use `lobsters` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const lobsters = defineFaviconUrls('lobsters', favicons)
