import { imageHosts, isFlickrNsid } from '../pages/flickr.js'
import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

const checks = { nsid: isFlickrNsid }

// A member's buddyicon is 300 by 300 under `_r`, and 150, 100, 60 and 48 wide under `_l`, `_m`,
// `_s` and no suffix.
const icons = iconRows([
  {
    key: 'profile',
    main: '{scheme}://live.staticflickr.com/{server}/buddyicons/{nsid}_r.jpg',
    aliases: [
      '{scheme}://{host}/{server}/buddyicons/{nsid}_r.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}_l.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}_m.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}_s.jpg',
      '{scheme}://{host}/{server}/buddyicons/{nsid}.jpg',
    ],
  },
])

export const flickr = defineIconUrls(icons, { hosts: imageHosts, checks })
