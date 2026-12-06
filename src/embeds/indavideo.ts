import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// embed.indavideo.hu answers 302 onto indavideo.hu for the same path.
const embedHosts = { exact: ['indavideo.hu', 'embed.indavideo.hu'] }

// A video id is lowercase hex: the player answers an empty shell for it in capitals.
const videoIdRegex = /^[\da-f]+$/

const checks = { id: videoIdRegex }

// The player answers 301 from a trailing slash. The video page names the same video. The retired
// Flash players named the video in `vID`, and the same id plays on the current player. The route
// words are lowercase only.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://indavideo.hu/player/video/{id}',
    aliases: [
      '{scheme}://{host}/player/video/{id}',
      '{scheme}://{host}/video/{id}',
      'http://files.indavideo.hu/player/gup.swf?vID={id}',
      'http://files.indavideo.hu/player/vc_o.swf?vID={id}',
      'http://assets.indavideo.hu/swf/player.swf?vID={id}',
    ],
    page: 'https://indavideo.hu/video/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const indavideo = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
