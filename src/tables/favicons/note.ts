import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://note.com/api/v2/creators/{username}',
    isBuildOnly: true,
    pointers: ['/data/profileImageUrl'],
  },
])

/** @deprecated Use `note` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const note = defineFaviconUrls('note', favicons)
