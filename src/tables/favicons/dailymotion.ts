import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'
import { imageHosts } from '../icons/dailymotion.js'

// An account without an avatar gets the generic silhouette under /d/.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://{host}/d/{image}/{size}' },
  {
    key: 'api',
    main: '{scheme}://api.dailymotion.com/user/{username}?fields=avatar_720_url',
    isBuildOnly: true,
    pointers: ['/avatar_720_url'],
  },
  // The API answers with the literal key `owner.avatar_720_url`, not a nested owner.
  {
    key: 'api',
    main: '{scheme}://api.dailymotion.com/playlist/{id}?fields=owner.avatar_720_url',
    isBuildOnly: true,
    pointers: ['/owner.avatar_720_url'],
  },
])

/** @deprecated Use `dailymotion` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const dailymotion = defineFaviconUrls('dailymotion', favicons, {
  hosts: imageHosts,
})
