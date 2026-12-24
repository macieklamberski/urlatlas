import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'

// A resized avatar carries its crop box in the file name.
// A member without an avatar shows the default avatar, its file named by size and build hash, as
// `avatar48-DSi8lXxI.png`.
const favicons = faviconRows([
  { key: 'placeholder', main: '{scheme}://s.ltrbxd.com/static/img/avatar{size}-{hash}.png' },
  {
    key: 'icon',
    main: '{scheme}://a.ltrbxd.com/resized/{+path}-0-1000-0-1000-crop.{extension}{?v}',
    aliases: ['{scheme}://a.ltrbxd.com/resized/{+path}-0-{width}-0-{height}-crop.{extension}{?v}'],
  },
])

/** @deprecated Use `letterboxd` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const letterboxd = defineFaviconUrls('letterboxd', favicons)
