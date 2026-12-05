import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const checks = { id: digitsRegex }

// NBC News and TODAY share one player and one id space, `mmvo{digits}`, and the server reads the
// prefix and the route words in any case. The widget and offsite routes answer 301 onto
// `/embedded-video/mmvo{digits}`, and a video page names the video by its trailing digits.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.nbcnews.com/news/embedded-video/mmvo{id}',
    aliases: [
      'https://www.nbcnews.com/embedded-video/mmvo{id}',
      'https://www.nbcnews.com/widget/video-embed/{id}',
      'https://www.nbcnews.com/video/{slug}-{id}',
    ],
  },
  {
    key: 'video',
    main: 'https://www.today.com/today/embedded-video/mmvo{id}',
    aliases: [
      'https://www.today.com/embedded-video/mmvo{id}',
      'https://www.today.com/offsite/{slug}-{id}',
      'https://www.today.com/video/{slug}-{id}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const nbcnews = /* @__PURE__ */ defineTable(embeds, embedOptions)
