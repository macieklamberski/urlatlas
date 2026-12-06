import { isFlickrNsid } from '../platforms/flickr.js'
import { defineFaviconUrls } from '../utils/favicons.js'
import { faviconRows } from '../utils/rows.js'

// The farm hosts serve the same buddyicons as live.staticflickr.com.
const hosts = { exact: ['live.staticflickr.com', /^farm\d+\.staticflickr\.com$/] }

const checks = { nsid: isFlickrNsid }

// A member's buddyicon is 300 by 300 under `_r`, and 150, 100, 60 and 48 wide under `_l`, `_m`,
// `_s` and no suffix.
const favicons = faviconRows([
  {
    key: 'icon',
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

export const flickr = /* @__PURE__ */ defineFaviconUrls('flickr', favicons, { hosts, checks })
