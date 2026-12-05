import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://note.com/api/v2/creators/{username}',
    isBuildOnly: true,
    pointers: ['/data/profileImageUrl'],
  },
])

export const note = /* @__PURE__ */ defineFaviconUrls('note', favicons)
