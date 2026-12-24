import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { dottedVersionRegex } from '../../utils/urls.js'

const flashPlayerRegex = /^(?:\w*player|loader)$/

// The static host's Flash players sat under a version folder, as `v1.0.0080`, and the video
// players among them are named `player.swf` or end in it, as `qplayer.swf`, or are the
// `loader.swf` Youku's own pages and embed codes used, which names the video in `VideoIDS` too.
const checks = { version: dottedVersionRegex, player: flashPlayerRegex }

// The player answers the same shell for any id, and the video page names the id. The player
// matches its route word in lowercase only, and serves the same shell with a trailing slash. The
// retired Flash players carried the same id: `player.php` answers 302 to a Flash file that names
// it in `VideoIDS`. The Flash folder player named a folder and the video's place in it, and the
// video by the same id.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://player.youku.com/embed/{id}',
    aliases: [
      'http://player.youku.com/player.php/sid/{id}/v.swf',
      'http://player.youku.com/player.php/Type/Folder/Fid/{folder}/Ob/{order}/Pt/{position}/sid/{id}/v.swf',
      'http://player.youku.com/player.php/Type/Folder/Fid/{folder}/Ob/{order}/sid/{id}/v.swf',
      'http://static.youku.com/{version}/v/swf/{player}.swf?VideoIDS={id}',
    ],
    page: { main: 'https://v.youku.com/v_show/id_{id}.html' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const youku = defineEmbedUrls(embeds, embedOptions)
