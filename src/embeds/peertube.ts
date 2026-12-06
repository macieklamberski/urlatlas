import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

// PeerTube writes a video or playlist id as a uuid or as the 22-character short form its
// translator writes over the flickrBase58 alphabet, which holds no 0, O, I or l. The shape is the
// whole guard, since an instance runs on any host: looser, it reads any site's `/w/{slug}`.
const shortIdRegex = /^[1-9A-HJ-NP-Za-km-z]{22}$/

const isPeertubeId = (value: string): boolean => {
  return uuidRegex.test(value) || shortIdRegex.test(value)
}

const checks = { id: isPeertubeId }

// The player is `/videos/embed/{id}` on the instance that hosts the video. The watch page,
// `/w/{id}`, and the one PeerTube served before 4.0, `/videos/watch/{id}`, play the same video. A
// playlist plays at `/video-playlists/embed/{id}`, and its watch page is `/w/p/{id}`. The video
// player keeps where it starts and stops and whether it loops, and the playlist player the video
// it opens on.
const embeds = embedRows([
  {
    key: 'playlist',
    main: '{scheme}://{host}/video-playlists/embed/{id}{?playlistPosition}',
    aliases: ['{scheme}://{host}/w/p/{id}{?playlistPosition}'],
    page: '{scheme}://{host}/w/p/{id}',
  },
  {
    key: 'video',
    main: '{scheme}://{host}/videos/embed/{id}{?start,stop,loop}',
    aliases: [
      '{scheme}://{host}/w/{id}{?start,stop,loop}',
      '{scheme}://{host}/videos/watch/{id}{?start,stop,loop}',
    ],
    page: '{scheme}://{host}/w/{id}',
  },
])

// An instance is read on any host. An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const peertube = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
