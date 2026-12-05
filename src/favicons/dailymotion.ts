import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const imageHosts = { exact: [/^s\d+\.dmcdn\.net$/] }

// An account without an avatar gets the generic silhouette under /d/.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://{host}/d/{image}/{size}' },
  {
    key: 'api',
    main: 'https://api.dailymotion.com/user/{username}?fields=avatar_720_url',
    isBuildOnly: true,
    pointers: ['/avatar_720_url'],
  },
  // The API answers with the literal key `owner.avatar_720_url`, not a nested owner.
  {
    key: 'api',
    main: 'https://api.dailymotion.com/playlist/{id}?fields=owner.avatar_720_url',
    isBuildOnly: true,
    pointers: ['/owner.avatar_720_url'],
  },
])

export const dailymotion = /* @__PURE__ */ defineFaviconUrls('dailymotion', favicons, {
  hosts: imageHosts,
})
