import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// An avatar's suffix names its size: `_normal` is 48 by 48 pixels and `_400x400` the largest.
const favicons = faviconRows([
  {
    key: 'icon',
    main: '{scheme}://pbs.twimg.com/profile_images/{id}/{name}_400x400.{extension}',
    aliases: ['{scheme}://pbs.twimg.com/profile_images/{id}/{name}_normal.{extension}'],
  },
])

/** @deprecated Use `x` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const x = defineFaviconUrls('x', favicons)
