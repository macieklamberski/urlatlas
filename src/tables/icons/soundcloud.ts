import { defineIconUrls } from '../../utils/icons.js'
import { iconRows } from '../../utils/rows.js'

export const imageHosts = { exact: [/^i\d+\.sndcdn\.com$/] }

export const sizeRegex = /^(?:mini|tiny|small|badge|t67x67|large|t300x300|crop)$/

// An avatar comes in named sizes, `-large` at 100 pixels up to `-t500x500`, and so does an
// `artworks-` cover. The larger `-t1080x1080` and `-t3000x3000` pages and feeds give, and
// `-original`, the upload as it was, are read as written.
const icons = iconRows([
  // A user without an avatar gets the stock `default_avatar` image, in the same named sizes.
  {
    key: 'user',
    main: '{scheme}://a1.sndcdn.com/images/default_avatar_t500x500.png',
    aliases: ['{scheme}://a1.sndcdn.com/images/default_avatar_{size}.png'],
    checks: { size: sizeRegex },
    isPlaceholder: true,
  },
  {
    key: 'user',
    main: '{scheme}://{host}/avatars-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/avatars-{image}-{size}.{extension}'],
    checks: { size: sizeRegex },
  },
  { key: 'user', main: '{scheme}://{host}/avatars-{image}' },
  // A track and a playlist share the cover URL, and a playlist's cover is the icon of its feed.
  {
    key: 'image',
    main: '{scheme}://{host}/artworks-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/artworks-{image}-{size}.{extension}'],
    checks: { size: sizeRegex },
  },
  { key: 'image', main: '{scheme}://{host}/artworks-{image}' },
])

export const soundcloud = defineIconUrls(icons, {
  hosts: imageHosts,
})
