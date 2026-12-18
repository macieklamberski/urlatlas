import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { dotlessRegex } from '../utils/urls.js'

// `video.wordpress.com` is the player host the oEmbed answer writes, and `videopress.com` serves
// the same player. Both answer 301 from `www`.
const embedHosts = {
  exact: [
    'videopress.com',
    'video.wordpress.com',
    'v0.wordpress.com',
    's0.videopress.com',
    'v.wordpress.com',
  ],
}

// A guid never holds a dot, so a root file on the Flash host, as a swf, names no video.
const checks = { guid: dotlessRegex }

// `at` is where playback starts and `loop` whether it loops.
const playerQuery = '{?at,loop}'

// The player serves a trailing slash and sends its route word in capitals to the home page. The
// `/v/` page names the same video. The retired Flash player named it in `guid` on its query, or
// as the whole path of `v.wordpress.com`.
const embeds = embedRows([
  {
    key: 'video',
    main: `https://video.wordpress.com/embed/{guid}${playerQuery}`,
    aliases: [
      `{scheme}://{host}/embed/{guid}${playerQuery}`,
      `{scheme}://{host}/v/{guid}${playerQuery}`,
      'http://v0.wordpress.com/player.swf?guid={guid}',
      'http://s0.videopress.com/player.swf?guid={guid}',
      'http://v.wordpress.com/{guid}',
    ],
    page: { main: 'https://videopress.com/v/{guid}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const videopress = defineEmbedUrls(embeds, embedOptions)
