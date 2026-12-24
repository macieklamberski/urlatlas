import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'
import { channelImageHosts } from '../icons/bitchute.js'

// The `_large` rendition is 570 by 556, the `_medium` one a 400 by 400 square.
// A channel without an image shows the site's share image.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://bcfiles.bitchute.com/img/share/bc-sharing.webp' },
  {
    key: 'icon',
    main: '{scheme}://{host}/live/channel_images/{channel}/{image}_medium.{extension}',
    aliases: ['{scheme}://{host}/live/channel_images/{channel}/{image}_large.{extension}'],
  },
])

/** @deprecated Use `bitchute` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const bitchute = defineFaviconUrls('bitchute', favicons, {
  hosts: channelImageHosts,
})
