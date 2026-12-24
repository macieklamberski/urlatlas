import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

// A product's logo is built from the `logoUuid` of its page. A topic image comes in any shape, and
// imgix crops it to a square.
const icons = iconRows([
  // The topics index and a missing topic carry Product Hunt's own logo as their image.
  {
    key: 'topic',
    main: '{scheme}://ph-static.imgix.net/product-hunt-logo-horizontal-orange-background.png{?auto}',
    isPlaceholder: true,
  },
  { key: 'product', main: '{scheme}://ph-files.imgix.net/{logoUuid}', isBuildOnly: true },
  // A product logo and a topic image share the host.
  {
    key: 'image',
    main: '{scheme}://ph-files.imgix.net/{image}?fit=crop&w=256&h=256',
    aliases: ['{scheme}://ph-files.imgix.net/{image}{?fit,w,h}'],
  },
])

export const producthunt = defineIconUrls(icons)
