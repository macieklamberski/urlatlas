import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A video id is digits, which tells the legacy video page `/v/{id}` from the player's own files
// under `/v/`.
const checks = { id: digitsRegex }

// Fox News and Fox Business are separate id spaces: a Fox Business id answers 404 on the Fox News
// player. So each brand is a row on its own hosts, and its key names the brand. The video page
// names the player `video-embed.html`, which answers 404 when the id comes as `id` or the route in
// capitals. The share snippet's `embed.js` script writes that player for its `id`. The legacy
// video page `/v/{id}/{slug}/` answers 301 onto the video page, which names the same video.
const embeds = embedRows([
  {
    key: 'foxnews',
    main: 'https://video.foxnews.com/v/video-embed.html?video_id={id}',
    aliases: [
      'https://video.foxnews.com/v/embed.js?id={id}',
      'https://video.foxnews.com/v/{id}/{slug}',
      'https://video.foxnews.com/v/{id}',
    ],
    page: 'https://www.foxnews.com/video/{id}',
  },
  {
    key: 'foxbusiness',
    main: 'https://video.foxbusiness.com/v/video-embed.html?video_id={id}',
    aliases: [
      'https://video.foxbusiness.com/v/embed.js?id={id}',
      'https://video.foxbusiness.com/v/{id}/{slug}',
      'https://video.foxbusiness.com/v/{id}',
    ],
    page: 'https://www.foxbusiness.com/video/{id}',
  },
])

// An embed keeps no parameter and no fragment its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const foxnews = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
