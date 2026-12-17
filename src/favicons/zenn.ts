import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// Zenn serves its own logo for a missing profile and a generic topic.png for a topic without an
// image, both under /images/, and serves the logo under /Images/ too. Uploaded icons live under
// /user-upload/.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: '{scheme}://static.zenn.studio/images{/path*}',
    aliases: ['{scheme}://static.zenn.studio/Images{/path*}'],
  },
  { key: 'placeholder', main: '{scheme}://zenn.dev/images{/path*}' },
])

/** @deprecated Use the `zenn` table of `urlatlas/icons`. */
export const zenn = defineFaviconUrls('zenn', favicons)
