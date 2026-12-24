import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'
import { imageHosts, isFlickrNsid } from '../pages/flickr.js'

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

/** @deprecated Use `flickr` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const flickr = defineFaviconUrls('flickr', favicons, { hosts: imageHosts, checks })
