import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// Every publisher plays its videos on its own `customer-{code}` label.
const accountHosts = { tenant: ['cloudflarestream.com'] }

// `startTime` is where the video starts and `loop` whether it repeats. A publisher's player
// answers 404 off its `/iframe` route, and its `/watch` page plays the same video. The shared
// player on iframe.videodelivery.net plays every account's video by its id alone, as do its
// iframe.cloudflarestream.com spelling, the bare host's `/iframe` route and the watch pages. The
// loader script names the video in `video`, and builds the shared player from it.
const embeds = pageRows([
  {
    key: 'video',
    main: '{scheme}://{host}/{videoId}/iframe{?startTime,loop}',
    aliases: ['{scheme}://{host}/{videoId}/watch{?startTime,loop}'],
  },
  {
    key: 'video',
    main: 'https://iframe.videodelivery.net/{videoId}{?startTime,loop}',
    aliases: [
      'https://videodelivery.net/{videoId}/iframe{?startTime,loop}',
      'https://watch.videodelivery.net/{videoId}{?startTime,loop}',
      'https://iframe.cloudflarestream.com/{videoId}{?startTime,loop}',
      'https://watch.cloudflarestream.com/{videoId}{?startTime,loop}',
      'https://embed.videodelivery.net/embed/{loader}.js?video={videoId}',
      'https://embed.cloudflarestream.com/embed/{loader}.js?video={videoId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: accountHosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const cloudflarestream = /* @__PURE__ */ defineTable(embeds, embedOptions)
