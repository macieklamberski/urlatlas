import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { slashlessRegex } from '../../utils/urls.js'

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
    page: { main: 'https://www.mixcloud.com/{user}/{slug}/' },
  },
  // The widget's `feed` also holds the show's whole page URL, and so does the retired Flash
  // loader's.
  {
    key: 'show',
    main: 'https://www.mixcloud.com/widget/iframe/{?feed}',
    aliases: ['https://www.mixcloud.com/media/swf/player/mixcloudLoader.swf{?feed}'],
    unwrap: 'feed',
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const mixcloud = defineEmbedUrls(embeds, embedOptions)
