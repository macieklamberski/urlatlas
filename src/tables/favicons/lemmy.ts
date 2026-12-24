import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v3/community?name={community}',
    isBuildOnly: true,
    pointers: ['/community_view/community/icon'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v3/user?username={username}&limit=1',
    isBuildOnly: true,
    pointers: ['/person_view/person/avatar'],
  },
])

/** @deprecated Use `lemmy` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const lemmy = defineFaviconUrls('lemmy', favicons)
