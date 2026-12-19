import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// One Hatena ID names the account on Bookmark, Antenna, Fotolife and Blog. The CDN redirects a
// user without an icon, or an unknown name, to a generic image.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://cdn.profile-image.st-hatena.com/default_profile_images/{file}',
    isPlaceholder: true,
  },
  {
    key: 'user',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
  },
])

export const hatena = defineIconUrls(icons)
