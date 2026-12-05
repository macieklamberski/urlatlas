import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

const playerHosts = { exact: ['cdn.jwplayer.com', 'content.jwplatform.com'] }

// The first hyphen ends the media id and starts the player id.
const mediaIdRegex = /^[^-]+$/

const checks = { mediaId: mediaIdRegex }

// The player plays a media or a playlist under one id grammar, and answers 404 for an unknown
// one. The player id picks the publisher's saved player, whose config decides ads and autostart,
// so it is kept. A player id left empty answers 404, where the default player plays. The preview
// page and the loader script name the same player. The setup script names the media through the
// media API or a retired playlist feed, and `jwpsrv.com/feed/` answers 404 for ids the player
// plays.
const embeds = pageRows([
  {
    key: 'media',
    main: 'https://cdn.jwplayer.com/players/{mediaId}-{playerId}.html',
    aliases: [
      '{scheme}://{host}/players/{mediaId}-{playerId}.html',
      '{scheme}://{host}/players/{mediaId}-{playerId}.js',
      '{scheme}://{host}/previews/{mediaId}-{playerId}',
    ],
  },
  {
    key: 'media',
    main: 'https://cdn.jwplayer.com/players/{mediaId}.html',
    aliases: [
      '{scheme}://{host}/players/{mediaId}.html',
      '{scheme}://{host}/players/{mediaId}-.html',
      '{scheme}://{host}/previews/{mediaId}',
      '{scheme}://{host}/v2/media/{mediaId}',
      '{scheme}://{host}/feeds/{mediaId}.json',
      '{scheme}://{host}/jw6/{mediaId}.xml',
      'https://jwpsrv.com/feed/{mediaId}.rss',
    ],
  },
])

// A player keeps no parameter or fragment its rows do not name.
const embedOptions = {
  hosts: playerHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const jwplayer = /* @__PURE__ */ defineTable(embeds, embedOptions)
