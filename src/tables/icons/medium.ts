import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// Pages link images on `miro.medium.com`, which crops to a square under
// `/v2/resize:fill:{size}:{size}/`. The older `cdn-images-1.medium.com` serves the same images and
// redirects its `/fit/c/{size}/{size}/` crop to that path. A publication without a logo carries
// Medium's 545 by 106 wordmark.
const icons = iconRows([
  {
    key: 'publication',
    main: '{scheme}://miro.medium.com{/path*}/1*TGH72Nnw24QL3iV9IOm4VA.png',
    isPlaceholder: true,
  },
  {
    key: 'publication',
    main: '{scheme}://cdn-images-1.medium.com{/path*}/1*TGH72Nnw24QL3iV9IOm4VA.png',
    isPlaceholder: true,
  },
  // The default avatar of a user who uploaded none.
  {
    key: 'user',
    main: '{scheme}://miro.medium.com{/path*}/1*dmbNkD5D-u45r44go_cf0g.png',
    isPlaceholder: true,
  },
  {
    key: 'user',
    main: '{scheme}://cdn-images-1.medium.com{/path*}/1*dmbNkD5D-u45r44go_cf0g.png',
    isPlaceholder: true,
  },
  // An avatar and a publication logo share the crop, so the URL does not say whose image it is.
  {
    key: 'image',
    main: '{scheme}://miro.medium.com/v2/resize:fill:{size}:{size}/{image}',
    aliases: ['{scheme}://cdn-images-1.medium.com/v2/resize:fill:{size}:{size}/{image}'],
  },
  { key: 'image', main: '{scheme}://cdn-images-1.medium.com/fit/c/{size}/{size}/{image}' },
])

export const medium = defineIconUrls(icons)
