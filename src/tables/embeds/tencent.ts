import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { dotlessRegex } from '../../utils/urls.js'

// A vid names a video and never holds a dot, so a file name in it names no player.
// A cover ID is longer than the one-letter folder an old series URL files it under.
const checks = { vid: dotlessRegex, cid: (value: string) => value.length > 1 }

// The player answers one shell for any vid and 404 for its path in capitals. The older
// `/iframe/player.html` is a stub that moves onto it, and `/iframe/preview.html` is the mobile
// player of the same era. The watch page names the same video. The retired Flash player named the
// video in `vid` on the static and the image cache host.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://v.qq.com/txp/iframe/player.html?vid={vid}',
    aliases: [
      'https://v.qq.com/iframe/player.html?vid={vid}',
      'https://v.qq.com/iframe/preview.html?vid={vid}',
      'http://static.video.qq.com/TPout.swf?vid={vid}',
      'http://imgcache.qq.com/tencentvideo_v1/playerv3/TPout.swf?vid={vid}',
    ],
    // A cover is a series. Its page names the video only in the segment after the cover ID.
    page: {
      main: 'https://v.qq.com/x/page/{vid}.html',
      aliases: ['https://v.qq.com/x/cover/{cid}/{vid}.html'],
    },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const tencent = defineEmbedUrls(embeds, embedOptions)
