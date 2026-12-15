import { defineIconUrls } from '../utils/icons.js'
import { iconRows } from '../utils/rows.js'

export const imageHosts = { exact: [/^i\d+\.sndcdn\.com$/] }

export const sizeRegex = /^(?:mini|tiny|small|badge|t67x67|large|t300x300|crop)$/

// A track or playlist with its own artwork carries an `artworks-` image instead, which is the
// item's cover and no icon of the user, so no row reads it. An avatar comes in named sizes,
// `-large` at 100 pixels up to `-t500x500`. `-original` is the upload as it was, so it is read as
// written.
const icons = iconRows([
  {
    key: 'user',
    main: '{scheme}://{host}/avatars-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/avatars-{image}-{size}.{extension}'],
    checks: { size: sizeRegex },
  },
  { key: 'user', main: '{scheme}://{host}/avatars-{image}' },
])

export const soundcloud = defineIconUrls(icons, {
  hosts: imageHosts,
})
