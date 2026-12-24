import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// `avatars` lists one image per size, each a path on the instance.
const favicons = faviconRows([
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/video-channels/{name}',
    isBuildOnly: true,
    variant: 'channel',
    pointers: ['/avatars'],
  },
  {
    key: 'api',
    main: '{scheme}://{host}/api/v1/accounts/{name}',
    isBuildOnly: true,
    variant: 'account',
    pointers: ['/avatars'],
  },
  { key: 'icon', main: '{scheme}://{host}/lazy-static/avatars/{file}' },
])

/** @deprecated Use `peertube` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const peertube = defineFaviconUrls('peertube', favicons)
