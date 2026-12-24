import { urlRows } from '../../utils/rows.js'
import { defineTable } from '../../utils/tables.js'
import { digitsRegex, hexRegex } from '../../utils/urls.js'
import { imageHosts } from '../pages/flickr.js'

// The sizes up to `b` share the photo's secret, and the bare name is its 500 pixel copy. `h`, `k`
// and the original each have a secret of their own, so `_h` with this secret answers 410.
const sharedSecretSizeRegex = /^[sqtmnwzcb]$/

// Any server segment serves the photo, so `/0/` stands in for the photo's own server. A wrong
// secret answers 410. The farm segment in front of the server, as the `c2.` host writes it, changes
// nothing.
const thumbnails = urlRows([
  {
    key: 'photo',
    main: '{scheme}://live.staticflickr.com/0/{photoId}_{secret}_b.jpg',
    aliases: [
      '{scheme}://{host}/{server}/{photoId}_{secret}_{size}.jpg',
      '{scheme}://{host}/{server}/{photoId}_{secret}.jpg',
      '{scheme}://{host}/{farm}/{server}/{photoId}_{secret}_{size}.jpg',
      '{scheme}://{host}/{farm}/{server}/{photoId}_{secret}.jpg',
    ],
    checks: {
      farm: digitsRegex,
      server: digitsRegex,
      photoId: digitsRegex,
      secret: hexRegex,
      size: sharedSecretSizeRegex,
    },
  },
])

// A query changes nothing in the picture, as the `?v=0` of old posts.
const options = {
  hosts: imageHosts,
  isQueryKept: false,
}

export const flickr = defineTable(thumbnails, options)
