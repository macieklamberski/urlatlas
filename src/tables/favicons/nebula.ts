import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://content.api.nebula.app/content/{slug}/',
    isBuildOnly: true,
    pointers: ['/images/avatar/src'],
  },
])

/** @deprecated Use `nebula` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const nebula = defineFaviconUrls('nebula', favicons)
