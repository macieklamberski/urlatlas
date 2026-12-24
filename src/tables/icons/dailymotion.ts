import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

export const imageHosts = { exact: [/^s\d+\.dmcdn\.net$/] }

// An account without an avatar gets the generic silhouette, which has its own id at each size.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://{host}/d/5000002HraHpp/{size}',
    aliases: [
      '{scheme}://{host}/d/5000002gA7V_a/{size}', // 25x25
      '{scheme}://{host}/d/5000002Oa8nfX/{size}', // 60x60
      '{scheme}://{host}/d/50000023nExdo/{size}', // 80x80
      '{scheme}://{host}/d/5000002qv7II1/{size}', // 120x120
      '{scheme}://{host}/d/5000002ikMRvz/{size}', // 190x190
      '{scheme}://{host}/d/5000002rEUa8Z/{size}', // 240x240
      '{scheme}://{host}/d/5000002la6-_E/{size}', // 360x360
      '{scheme}://{host}/d/5000002EZLZcL/{size}', // 480x480
    ],
    isPlaceholder: true,
  },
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
