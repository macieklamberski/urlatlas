import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// `3cat.cat` serves the players since the 3Cat rebrand. `ccma.cat` and `tv3.cat` answer 301 from
// every player and page route onto it, with the same id.
const embedHosts = { exact: ['3cat.cat', 'ccma.cat', 'tv3.cat'] }

// The player answers 308 onto its trailing slash. The frame from before the rebrand, its Super3
// spelling, which answers 301 onto the `sx3` skin, and a video's page on each host name the same
// video, and the video player plays a Super3 id. The route words are lowercase only.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.3cat.cat/3cat/video/{id}/embed/',
    aliases: [
      '{scheme}://{host}/3cat/video/{id}/embed/',
      '{scheme}://{host}/video/embed/super3/{id}/',
      '{scheme}://{host}/video/embed/sx3/{id}/',
      '{scheme}://{host}/video/embed/{id}/',
      '{scheme}://{host}/3cat/{slug}/video/{id}/',
      '{scheme}://{host}/tv3/alacarta/{program}/{slug}/video/{id}/',
      '{scheme}://{host}/video/{id}/',
      '{scheme}://{host}/videos/{id}',
    ],
    page: 'https://www.ccma.cat/video/{id}/',
  },
  {
    key: 'audio',
    main: 'https://www.3cat.cat/3cat/audio/{id}/embed/',
    aliases: ['{scheme}://{host}/3cat/audio/{id}/embed/', '{scheme}://{host}/audio/embed/{id}/'],
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const ccma = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
