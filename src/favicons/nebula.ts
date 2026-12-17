import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://content.api.nebula.app/content/{slug}/',
    isBuildOnly: true,
    pointers: ['/images/avatar/src'],
  },
])

/** @deprecated Use the `nebula` table of `urlatlas/icons`. */
export const nebula = defineFaviconUrls('nebula', favicons)
