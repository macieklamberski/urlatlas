import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// The CDN redirects a user without an icon, or an unknown name, to a generic image.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: 'https://cdn.profile-image.st-hatena.com/default_profile_images/{file}',
  },
  {
    key: 'icon',
    main: 'https://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
  },
])

export const hatenaBookmark = /* @__PURE__ */ defineFaviconUrls('hatena-bookmark', favicons)
