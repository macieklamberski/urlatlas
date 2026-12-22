import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// The CDN redirects a user without an icon, or an unknown name, to a generic image.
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
  // The owner's feeds show the owner's image.
  {
    key: 'user-tag',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
  {
    key: 'bookmarks',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
    isBuildOnly: true,
  },
])

export const hatenaBookmark = defineIconUrls(icons)
