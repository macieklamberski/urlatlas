import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// An organization's discussions page names the organization `org`.
const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://github.com/{owner}.png' },
  { key: 'icon', main: '{scheme}://github.com/{org}.png', isBuildOnly: true },
])

/** @deprecated Use `github` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const github = defineFaviconUrls('github', favicons)
