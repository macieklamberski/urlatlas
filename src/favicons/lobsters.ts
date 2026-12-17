import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://lobste.rs/avatars/{username}-100.png' },
])

/** @deprecated Use the `lobsters` table of `urlatlas/icons`. */
export const lobsters = defineFaviconUrls('lobsters', favicons)
