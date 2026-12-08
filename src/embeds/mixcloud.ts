import { defineNestedEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'
import { slashlessRegex } from '../utils/urls.js'

// The widget's own route, `/widget/iframe/`, is the player and names no account.
const userRegex = /^(?!widget$)[^/]+$/i

// A show is an account and a slug, each one segment of the path `feed` holds.
const checks = { user: userRegex, slug: slashlessRegex }

// The widget names a show by its path in `feed`. www answers 301 onto the widget host
// player-widget.mixcloud.com. The show's own page names it too. A site route of two segments, as
// `/discover/jazz/`, reads as a show the widget answers with an empty shell.
const embeds = embedRows([
  {
    key: 'show',
    main: 'https://www.mixcloud.com/widget/iframe/?feed=/{user}/{slug}/',
    aliases: ['https://player-widget.mixcloud.com/widget/iframe/?feed=/{user}/{slug}/'],
    page: 'https://www.mixcloud.com/{user}/{slug}/',
  },
])

// The widget also names a show by its whole page URL in `feed`, and the retired Flash loader by the
// page URL, so each reads as that page.
const wrappers = urlRows([
  { key: 'widget', main: 'https://www.mixcloud.com/widget/iframe/{?feed}' },
  { key: 'flash', main: 'https://www.mixcloud.com/media/swf/player/mixcloudLoader.swf{?feed}' },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const mixcloud = defineNestedEmbedUrls({
  param: 'feed',
  wrappers,
  embeds,
  options: embedOptions,
})
