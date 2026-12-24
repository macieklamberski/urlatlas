import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// An organization's name answers 404 from the users API, and the organizations API has it.
const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://dev.to/api/users/by_username?url={owner}',
    isBuildOnly: true,
    variant: 'user',
    pointers: ['/profile_image'],
  },
  {
    key: 'api',
    main: '{scheme}://dev.to/api/organizations/{owner}',
    isBuildOnly: true,
    variant: 'organization',
    pointers: ['/profile_image'],
  },
])

/** @deprecated Use `devto` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const devto = defineFaviconUrls('devto', favicons)
