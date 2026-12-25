import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The video player, its watch page, the legacy card and the script loader serve on these hosts.
// Seiga, manga and news write ids the video player answers 500 for, so their hosts are left out.
// `nico.ms` is the short host, which names the item right behind the host.
const embedHosts = {
  exact: ['nicovideo.jp', 'embed.nicovideo.jp', 'ext.nicovideo.jp', 'live.nicovideo.jp', 'nico.ms'],
}

// A broadcast id is `lv` and digits, and only the live host serves it.
const checks = { programId: /^lv\d+$/ }

// The ids the short host sends to a watch page, as `sm9`, `so38016254` or a thread's digits. It
// serves the ids of Seiga, manga and news too.
const shortVideoIdRegex = /^(?:nm|sm|so)?\d+$/

// Every player and card route names the item in the segment after its route word, and the oldest
// card, `/thumb?v={id}`, which answers 404 today, in its query. The broadcast
// row sits above the video row, and writes the video player's own host, so a broadcast id under a
// video route is the broadcast. The video
// player starts at `from`, in seconds. The script loader at `/thumb_watch/{id}` answers 302 to
// `/watch/{id}/script` on the player host.
const embeds = embedRows([
  {
    key: 'program',
    main: 'https://live.nicovideo.jp/embed/{programId}',
    aliases: [
      'https://embed.nicovideo.jp/watch/{programId}',
      '{scheme}://{host}/embed/{programId}',
      '{scheme}://{host}/watch/{programId}',
      '{scheme}://{host}/thumb/{programId}',
      '{scheme}://{host}/thumb?v={programId}',
      '{scheme}://{host}/thumb_watch/{programId}',
    ],
    page: {
      main: 'https://live.nicovideo.jp/watch/{programId}',
      aliases: ['{scheme}://nico.ms/{programId}'],
    },
  },
  {
    key: 'video',
    main: 'https://embed.nicovideo.jp/watch/{videoId}{?from}',
    aliases: [
      '{scheme}://{host}/watch/{videoId}{?from}',
      '{scheme}://{host}/watch/{videoId}/script{?from}',
      '{scheme}://{host}/embed/{videoId}{?from}',
      '{scheme}://{host}/thumb/{videoId}{?from}',
      '{scheme}://{host}/thumb?v={videoId}{&from}',
      '{scheme}://{host}/thumb_watch/{videoId}{?from}',
    ],
    page: { main: 'https://www.nicovideo.jp/watch/{videoId}' },
  },
  {
    key: 'video',
    main: 'https://embed.nicovideo.jp/watch/{videoId}{?from}',
    aliases: ['{scheme}://nico.ms/{videoId}{?from}'],
    checks: { videoId: shortVideoIdRegex },
    page: {
      main: 'https://www.nicovideo.jp/watch/{videoId}',
      aliases: ['{scheme}://nico.ms/{videoId}'],
    },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const niconico = defineEmbedUrls(embeds, embedOptions)
