import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// The API gives the `medium_` rendition of an avatar, and the same path serves `large_`. An
// avatar URL ends in a bare cache key, as `?1496713662`, which `{+file}` keeps as written.
// A profile without an avatar shows the site's share image.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://www.are.na/og-image.png' },
  {
    key: 'api',
    main: '{scheme}://api.are.na/v2/channels/{channel}?per=1',
    isBuildOnly: true,
    pointers: ['/user/avatar_image/display'],
  },
  {
    key: 'icon',
    main: '{scheme}://static.avatars.are.na/{id}/large_{+file}',
    aliases: ['{scheme}://static.avatars.are.na/{id}/medium_{+file}'],
  },
])

/** @deprecated Use `arena` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const arena = defineFaviconUrls('arena', favicons)
