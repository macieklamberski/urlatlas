import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The static host's Flash players sat under a version folder, as `v1.0.0080`, and the video
// players among them are named `player.swf` or end in it, as `qplayer.swf`.
const versionRegex = /^v[\d.]+$/
const flashPlayerRegex = /^\w*player$/

const checks = { version: versionRegex, player: flashPlayerRegex }

// The player answers the same shell for any id, and the video page names the id. The player
// matches its route word in lowercase only, and serves the same shell with a trailing slash. The
// retired Flash players carried the same id: `player.php` answers 302 to a Flash file that names
// it in `VideoIDS`.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://player.youku.com/embed/{id}',
    aliases: [
      'http://player.youku.com/player.php/sid/{id}/v.swf',
      'http://static.youku.com/{version}/v/swf/{player}.swf?VideoIDS={id}',
      'https://v.youku.com/v_show/id_{id}.html',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { trailingSlash: true },
}

export const youku = /* @__PURE__ */ defineTable(embeds, embedOptions)
