import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// The CDN redirects a user without an icon, or an unknown name, to a generic image.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: '{scheme}://cdn.profile-image.st-hatena.com/default_profile_images/{file}',
  },
  {
    key: 'icon',
    main: '{scheme}://cdn.profile-image.st-hatena.com/users/{username}/profile_256x256.png',
  },
])

/** @deprecated Use `hatena` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const hatenaBookmark = defineFaviconUrls('hatena-bookmark', favicons)
