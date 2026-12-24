import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// A product's logo is built from the `logoUuid` of its page. A topic image comes in any shape, and
// imgix crops it to a square.
const favicons = faviconRows([
  // The topics index and a missing topic carry Product Hunt's own logo as their image.
  {
    key: 'placeholder',
    main: '{scheme}://ph-static.imgix.net/product-hunt-logo-horizontal-orange-background.png{?auto}',
  },
  { key: 'icon', main: '{scheme}://ph-files.imgix.net/{logoUuid}', isBuildOnly: true },
  {
    key: 'icon',
    main: '{scheme}://ph-files.imgix.net/{image}?fit=crop&w=256&h=256',
    aliases: ['{scheme}://ph-files.imgix.net/{image}{?fit,w,h}'],
  },
])

/** @deprecated Use `producthunt` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const producthunt = defineFaviconUrls('producthunt', favicons)
