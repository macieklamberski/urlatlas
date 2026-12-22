import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

export const imageHosts = { exact: [/^s\d+\.dmcdn\.net$/] }

// An account without an avatar gets the one generic silhouette, `/d/5000002HraHpp/`.
const icons = iconRows([
  { key: 'user', main: '{scheme}://{host}/d/5000002HraHpp/{size}', isPlaceholder: true },
  {
    key: 'user',
    main: '{scheme}://api.dailymotion.com/user/{username}?fields=avatar_720_url',
    isBuildOnly: true,
    pointers: ['/avatar_720_url'],
  },
  // The API answers with the literal key `owner.avatar_720_url`, not a nested owner.
  {
    key: 'playlist',
    main: '{scheme}://api.dailymotion.com/playlist/{id}?fields=owner.avatar_720_url',
    isBuildOnly: true,
    pointers: ['/owner.avatar_720_url'],
  },
  // The owner's feeds show the owner's image.
  {
    key: 'videos',
    main: '{scheme}://api.dailymotion.com/user/{username}?fields=avatar_720_url',
    isBuildOnly: true,
    pointers: ['/avatar_720_url'],
  },
])

export const dailymotion = defineIconUrls(icons, {
  hosts: imageHosts,
})
