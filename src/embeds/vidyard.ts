import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// The player's thumbnail sits beside it as `{uuid}.jpg`, and no uuid holds a dot.
const checks = { uuid: dotlessRegex }

// The player answers the same shell for any uuid, where the share page answers 404 for an unknown
// one. The player without its extension, as the v4 embed script writes it, and the v3 loader
// script name the same video, and so does the share page. The retired `embed.vidyard.com/share/`
// and `share.vidyard.com/share/` answer 301 to the share page with the uuid kept.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://play.vidyard.com/{uuid}.html',
    aliases: [
      'https://play.vidyard.com/{uuid}',
      'https://play.vidyard.com/{uuid}.js',
      'https://share.vidyard.com/share/{uuid}',
      'https://embed.vidyard.com/share/{uuid}',
    ],
    page: 'https://share.vidyard.com/watch/{uuid}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true, ampersandEntity: true },
}

export const vidyard = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
