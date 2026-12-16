import { imageHosts } from '../platforms/flickr.js'
import { urlRows } from '../utils/rows.js'
import { defineTable } from '../utils/tables.js'
import { digitsRegex, hexRegex } from '../utils/urls.js'

// The sizes up to `b` share the photo's secret, and the bare name is its 500 pixel copy. `h`, `k`
// and the original each have a secret of their own, so `_h` with this secret answers 410.
const sharedSecretSizeRegex = /^[sqtmnwzcb]$/

// Any server segment serves the photo, so `/0/` stands in for the photo's own server. A wrong
// secret answers 410.
const thumbnails = urlRows([
  {
    key: 'photo',
    main: '{scheme}://live.staticflickr.com/0/{photoId}_{secret}_b.jpg',
    aliases: [
      '{scheme}://{host}/{server}/{photoId}_{secret}_{size}.jpg',
      '{scheme}://{host}/{server}/{photoId}_{secret}.jpg',
    ],
    checks: {
      server: digitsRegex,
      secret: hexRegex,
      size: sharedSecretSizeRegex,
    },
  },
])

export const flickr = defineTable(thumbnails, { hosts: imageHosts })
