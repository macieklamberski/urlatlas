import { hosts } from '../platforms/gitea.js'
import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512' },
])

/** @deprecated Use the `gitea` table of `urlatlas/icons`. */
export const gitea = defineFaviconUrls('gitea', favicons, { hosts })
