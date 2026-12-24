import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// Pages link images on `miro.medium.com`, which crops to a square under
// `/v2/resize:fill:{size}:{size}/`. The older `cdn-images-1.medium.com` serves the same images and
// crops under `/fit/c/{size}/{size}/`. A publication without a logo carries Medium's 545 by 106
// wordmark.
const favicons = faviconRows([
  {
    key: 'placeholder',
    main: '{scheme}://miro.medium.com{/path*}/1*TGH72Nnw24QL3iV9IOm4VA.png',
  },
  {
    key: 'placeholder',
    main: '{scheme}://cdn-images-1.medium.com{/path*}/1*TGH72Nnw24QL3iV9IOm4VA.png',
  },
  // The default avatar of a user who uploaded none.
  {
    key: 'placeholder',
    main: '{scheme}://miro.medium.com{/path*}/1*dmbNkD5D-u45r44go_cf0g.png',
  },
  {
    key: 'placeholder',
    main: '{scheme}://cdn-images-1.medium.com{/path*}/1*dmbNkD5D-u45r44go_cf0g.png',
  },
  { key: 'icon', main: '{scheme}://miro.medium.com/v2/resize:fill:{size}:{size}/{image}' },
  { key: 'icon', main: '{scheme}://cdn-images-1.medium.com/fit/c/{size}/{size}/{image}' },
])

/** @deprecated Use `medium` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const medium = defineFaviconUrls('medium', favicons)
