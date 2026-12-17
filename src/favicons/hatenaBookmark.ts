import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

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

/** @deprecated Use the `hatenaBookmark` table of `urlatlas/icons`. */
export const hatenaBookmark = defineFaviconUrls('hatena-bookmark', favicons)
