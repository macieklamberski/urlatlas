import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { slashlessRegex } from '../../utils/urls.js'

// The widget's own route, `/widget/iframe/`, is the player and names no account.
const userRegex = /^(?!widget$)[^/]+$/i

// A show is an account and a slug, each one segment of the path `feed` holds.
const checks = { user: userRegex, slug: slashlessRegex, playlist: slashlessRegex }

// The widget names a show by its path in `feed`. www answers 301 onto the widget host
// player-widget.mixcloud.com, which plays the same `feed` at its root. The show's own page names
// it too. A site route of two segments, as
// `/discover/jazz/`, reads as a show the widget answers with an empty shell.
const embeds = embedRows([
  {
    key: 'show',
    main: 'https://www.mixcloud.com/widget/iframe/?feed=/{user}/{slug}/',
    aliases: [
      'https://player-widget.mixcloud.com/widget/iframe/?feed=/{user}/{slug}/',
      'https://player-widget.mixcloud.com/?feed=/{user}/{slug}/',
    ],
    page: { main: 'https://www.mixcloud.com/{user}/{slug}/' },
  },
  {
    key: 'playlist',
    main: 'https://www.mixcloud.com/widget/iframe/?feed=/{user}/playlists/{playlist}/',
    aliases: [
      'https://player-widget.mixcloud.com/widget/iframe/?feed=/{user}/playlists/{playlist}/',
      'https://player-widget.mixcloud.com/?feed=/{user}/playlists/{playlist}/',
    ],
    page: { main: 'https://www.mixcloud.com/{user}/playlists/{playlist}/' },
  },
  // The widget's `feed` also holds the whole page URL of a show or a playlist, and so does the
  // retired Flash loader's.
  {
    key: 'show',
    main: 'https://www.mixcloud.com/widget/iframe/{?feed}',
    aliases: [
      'https://player-widget.mixcloud.com/widget/iframe/{?feed}',
      'https://player-widget.mixcloud.com/{?feed}',
      'https://www.mixcloud.com/media/swf/player/mixcloudLoader.swf{?feed}',
    ],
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
