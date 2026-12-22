import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

// A CDN transform names a crop of the image, as `t_rss_itunes_square_1400`.
const transformRegex = /^t_\w+$/

const checks = { transform: transformRegex }

// A show without cover art gets a stock microphone image from nuvolari-assets, and a user without
// an image gets null.
const icons = iconRows([
  {
    key: 'show',
    main: '{scheme}://d3wo5wojvuv7l.cloudfront.net/images.spreaker.com/nuvolari-assets/{file}',
    aliases: [
      '{scheme}://d3wo5wojvuv7l.cloudfront.net/{transform}/images.spreaker.com/nuvolari-assets/{file}',
    ],
    isPlaceholder: true,
  },
  {
    key: 'show',
    main: '{scheme}://api.spreaker.com/v2/shows/{showId}',
    isBuildOnly: true,
    pointers: ['/response/show/image_original_url'],
  },
  {
    key: 'podcast',
    main: '{scheme}://api.spreaker.com/v2/shows/{showId}',
    isBuildOnly: true,
    pointers: ['/response/show/image_original_url'],
  },
  // A user's podcast feed carries the user id in place of a show id.
  {
    key: 'podcast',
    main: '{scheme}://api.spreaker.com/v2/users/{userId}',
    isBuildOnly: true,
    pointers: ['/response/user/image_original_url'],
  },
])

export const spreaker = defineIconUrls(icons, { checks })
