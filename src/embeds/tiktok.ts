import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// tiktok.com answers 301 onto www.
const embedHosts = { exact: ['tiktok.com'] }

// A video id is digits, which tells `/embed/{id}` from the creator frame `/embed/@{handle}`.
const checks = { id: digitsRegex }

// TikTok's oEmbed writes the player `/player/v1/{id}`, and the older `/embed/v2/{id}` and
// `/embed/{id}` serve the same player page. The watch page under any handle names the video, and
// the retired mobile share link `m.tiktok.com/v/{id}.html` answers 301 onto it. The route words
// answer 404 in capitals.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.tiktok.com/player/v1/{id}{?lang,loop}',
    aliases: [
      '{scheme}://{host}/player/v1/{id}{?lang,loop}',
      '{scheme}://{host}/embed/v2/{id}{?lang}',
      '{scheme}://{host}/embed/{id}{?lang}',
      '{scheme}://{host}/@{handle}/video/{id}',
      '{scheme}://{host}/video/{id}',
      'https://m.tiktok.com/v/{id}.html',
    ],
  },
  {
    key: 'creator',
    main: 'https://www.tiktok.com/embed/@{handle}',
    aliases: ['{scheme}://{host}/embed/@{handle}', '{scheme}://{host}/@{handle}'],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, trailingSlash: true },
}

export const tiktok = /* @__PURE__ */ defineTable(embeds, embedOptions)
