import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'
import { imageHosts, sizeRegex } from '../icons/soundcloud.js'

// A track or playlist with its own artwork carries an `artworks-` image instead, which is the
// item's cover and no icon of the user. An avatar comes in named sizes, `-large` at 100 pixels up
// to `-t500x500`. `-original` is the upload as it was, so it is read as written.
const favicons = faviconRows([
  {
    key: 'icon',
    main: '{scheme}://{host}/avatars-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/avatars-{image}-{size}.{extension}'],
    checks: { size: sizeRegex },
  },
  { key: 'icon', main: '{scheme}://{host}/avatars-{image}' },
  {
    key: 'artwork',
    main: '{scheme}://{host}/artworks-{image}-t500x500.{extension}',
    aliases: ['{scheme}://{host}/artworks-{image}-{size}.{extension}'],
    checks: { size: sizeRegex },
  },
  { key: 'artwork', main: '{scheme}://{host}/artworks-{image}' },
])

/** @deprecated Use `soundcloud` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const soundcloud = defineFaviconUrls('soundcloud', favicons, {
  hosts: imageHosts,
})
