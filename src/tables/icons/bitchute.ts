import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

export const channelImageHosts = { exact: [/^static-\d+\.bitchute\.com$/] }

// The `_large` rendition is 570 by 556, the `_medium` one a 400 by 400 square and the `_small` one
// 263 by 263.
// A channel without an image shows the site's share image.
const icons = iconRows([
  {
    key: 'channel',
    main: '{scheme}://bcfiles.bitchute.com/img/share/bc-sharing.webp',
    isPlaceholder: true,
  },
  {
    key: 'channel',
    main: '{scheme}://{host}/live/channel_images/{channel}/{image}_medium.{extension}',
    aliases: [
      '{scheme}://{host}/live/channel_images/{channel}/{image}_large.{extension}',
      '{scheme}://{host}/live/channel_images/{channel}/{image}_small.{extension}',
    ],
  },
])

export const bitchute = defineIconUrls(icons, {
  hosts: channelImageHosts,
})
