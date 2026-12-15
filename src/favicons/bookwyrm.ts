import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// A user who never uploaded an avatar is served default_avi.jpg. An instance that names its static
// files by their content serves the same file under a hash of it, the same hash on every instance.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: '{scheme}://{host}{/base*}/images/default_avi.jpg',
    aliases: ['{scheme}://{host}{/base*}/images/default_avi.{hash}.jpg'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}{/base*}/user/{username}.json',
    isBuildOnly: true,
    pointers: ['/icon/url'],
  },
])

/** @deprecated Use the `bookwyrm` table of `urlatlas/icons`. */
export const bookwyrm = defineFaviconUrls('bookwyrm', favicons, {
  checks: { hash: hexRegex },
})
