import { isLocale } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The adult site's `/a/content/` holds videos the player cannot play, and its `a` is no language.
const checks = { language: isLocale }

// FC2 Video's player plays a video by its content id. It answers the route words in any case, and
// a URL without the trailing slash answers 302 to an error page, so the main URL writes the slash.
// The retired Flash player named the same content id in `i`, and old posts still carry it, with
// the title in `tl` and the length in seconds in `d`, which the player only showed. A blog's
// script on `admin.blog.fc2.com` names it in `id` and writes the player's loader for it. The
// video's content page, behind a language or not, names the same content id.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://video.fc2.com/embed/player/{videoId}/',
    aliases: [
      '{scheme}://video.fc2.com/embed/player/{videoId}/',
      '{scheme}://video.fc2.com/flv2.swf?i={videoId}{&tl,d}',
      '{scheme}://admin.blog.fc2.com/fc2video2.php?id={videoId}',
      '{scheme}://video.fc2.com/content/{videoId}/',
      '{scheme}://video.fc2.com/{language}/content/{videoId}/',
    ],
    page: { main: 'https://video.fc2.com/content/{videoId}/' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { slashRun: true, textCase: true, trailingSlash: true },
}

export const fc2 = defineEmbedUrls(embeds, embedOptions)
