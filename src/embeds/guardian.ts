import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// `guardian.co.uk` answers 301 onto `www.theguardian.com` with the path kept, and the apex
// `theguardian.com` onto `www`.
const embedHosts = {
  exact: [
    'theguardian.com',
    'guardian.co.uk',
    'embed.theguardian.com',
    'embedded-video.guardianapps.co.uk',
  ],
}

// The player's path is the video page's own, behind `/embed/video`. The server answers 404 to a
// route word in another case and to a trailing slash. The retired Flash player named its video by
// the page's JSON endpoint, the page's path with `/json` after it.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://embed.theguardian.com/embed/video/{section}/video/{year}/{month}/{day}/{slug}',
    aliases: [
      '{scheme}://{host}/{section}/video/{year}/{month}/{day}/{slug}/json',
      '{scheme}://{host}/{section}/video/{year}/{month}/{day}/{slug}',
    ],
    page: { main: 'https://www.theguardian.com/{section}/video/{year}/{month}/{day}/{slug}' },
  },
  // The retired player host answers 404 to every frame. Its `u` holds the video page's path, which
  // resolves against the page host.
  {
    key: 'video',
    main: 'https://embedded-video.guardianapps.co.uk/{?u}',
    unwrap: 'u',
    unwrapBase: 'https://theguardian.com',
  },
])

const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true },
}

export const guardian = defineEmbedUrls(embeds, embedOptions)
