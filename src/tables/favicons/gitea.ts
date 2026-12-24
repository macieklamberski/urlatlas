import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'
import { hosts } from '../pages/gitea.js'

const favicons = faviconRows([
  { key: 'icon', main: '{scheme}://{host}{/base*}/user/avatar/{owner}/512' },
])

/** @deprecated Use `gitea` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const gitea = defineFaviconUrls('gitea', favicons, { hosts })
