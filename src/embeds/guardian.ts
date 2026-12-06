import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// `guardian.co.uk` answers 301 onto `www.theguardian.com` with the path kept, and the apex
// `theguardian.com` onto `www`.
const pageHosts = { exact: ['theguardian.com', 'guardian.co.uk'] }

// The player's path is the video page's own, behind `/embed/video`. The server answers 404 to a
// route word in another case and to a trailing slash.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://embed.theguardian.com/embed/video/{section}/video/{year}/{month}/{day}/{slug}',
    aliases: ['{scheme}://{host}/{section}/video/{year}/{month}/{day}/{slug}'],
    page: 'https://www.theguardian.com/{section}/video/{year}/{month}/{day}/{slug}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: pageHosts,
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const guardian = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
