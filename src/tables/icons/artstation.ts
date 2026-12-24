import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A profile without an uploaded avatar gets a Gravatar URL whose fallback is default_avatar.jpg,
// which Gravatar serves through its i0 to i3.wp.com image proxy.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://www.artstation.com/assets/default_avatar.jpg',
    aliases: [
      '{scheme}://i0.wp.com/www.artstation.com/assets/default_avatar.jpg',
      '{scheme}://i1.wp.com/www.artstation.com/assets/default_avatar.jpg',
      '{scheme}://i2.wp.com/www.artstation.com/assets/default_avatar.jpg',
      '{scheme}://i3.wp.com/www.artstation.com/assets/default_avatar.jpg',
    ],
    isPlaceholder: true,
  },
  // The API answers 403 to a client its Cloudflare check stops.
  {
    key: 'profile',
    main: '{scheme}://www.artstation.com/users/{username}.json',
    isBuildOnly: true,
    pointers: ['/large_avatar_url'],
  },
  // The portfolio feed carries no image of its own, and its channel links the profile.
  {
    key: 'portfolio',
    main: '{scheme}://www.artstation.com/users/{username}.json',
    isBuildOnly: true,
    pointers: ['/large_avatar_url'],
  },
])

export const artstation = defineIconUrls(icons)
