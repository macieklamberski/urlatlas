import { defineFaviconUrls } from '../../utils/favicons.js'
import { faviconRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

// A channel avatar names its size after `=s`.
const favicons = faviconRows([
  {
    key: 'icon',
    main: '{scheme}://yt3.googleusercontent.com/{+image}=s900-{options}',
    aliases: ['{scheme}://yt3.googleusercontent.com/{+image}=s{size}-{options}'],
    checks: { size: digitsRegex },
  },
  {
    key: 'icon',
    main: '{scheme}://yt3.ggpht.com/{+image}=s900-{options}',
    aliases: ['{scheme}://yt3.ggpht.com/{+image}=s{size}-{options}'],
    checks: { size: digitsRegex },
  },
])

/** @deprecated Use `youtube` from `urlatlas/icons` instead. Removed in 2.0.0. */
export const youtube = defineFaviconUrls('youtube', favicons)
