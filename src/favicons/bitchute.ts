import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

const channelImageHosts = { exact: [/^static-\d+\.bitchute\.com$/] }

// The `_large` rendition is 570 by 556, the `_medium` one a 400 by 400 square.
// A channel without an image shows the site's share image.
const favicons = faviconRows([
  { key: 'placeholder', main: 'https://bcfiles.bitchute.com/img/share/bc-sharing.webp' },
  {
    key: 'icon',
    main: '{scheme}://{host}/live/channel_images/{channel}/{image}_medium.{extension}',
    aliases: ['{scheme}://{host}/live/channel_images/{channel}/{image}_large.{extension}'],
  },
])

/** @deprecated Use the `bitchute` table of `urlatlas/icons`. */
export const bitchute = defineFaviconUrls('bitchute', favicons, {
  hosts: channelImageHosts,
})
