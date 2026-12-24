import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// The CDN crops to a square only when both sides fit inside the raw file, which is often under
// 400 pixels on a side. A channel without an avatar carries an image off this host.
// A page without an image shows the site's empty thumbnail.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: '{scheme}://d33pksfia2a94m.cloudfront.net/assets/img/empty/empty_thumbnail_seo.png',
    aliases: [
      '{scheme}://d33pksfia2a94m.cloudfront.net/assets/img/empty/empty_thumbnail_seo.png{?w,h,q}',
    ],
  },
  {
    key: 'icon',
    main: '{scheme}://d3mcojo3jv0dbr.cloudfront.net{/path*}?w=200&h=200',
    aliases: ['{scheme}://d3mcojo3jv0dbr.cloudfront.net{/path*}{?w,h}'],
  },
])

/** @deprecated Use `postype` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const postype = defineFaviconUrls('postype', favicons)
