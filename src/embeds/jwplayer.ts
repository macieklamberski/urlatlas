import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

const embedHosts = { exact: ['cdn.jwplayer.com', 'content.jwplatform.com'] }

// The first hyphen ends the media id and starts the player id.
const mediaIdRegex = /^[^-]+$/

// RebelMouse's frame names the loader script with or without its scheme.
const scriptOriginRegex = /^(?:https?:)?\/\/(?:cdn\.jwplayer\.com|content\.jwplatform\.com)$/i

const checks = { mediaId: mediaIdRegex, scriptOrigin: scriptOriginRegex }

// The player plays a media or a playlist under one id grammar, and answers 404 for an unknown
// one. The player id picks the publisher's saved player, whose config decides ads and autostart,
// so it is kept. A player id left empty answers 404, where the default player plays. The preview
// page and the loader script name the same player. The setup script names the media through the
// media API or a retired playlist feed, and `jwpsrv.com/feed/` answers 404 for ids the player
// plays. RebelMouse frames the loader script on its publisher's own site, and nothing in that host
// names JW Player, so it reads on any host.
const embeds = embedRows([
  {
    key: 'media',
    main: 'https://cdn.jwplayer.com/players/{mediaId}-{playerId}.html',
    aliases: [
      '{scheme}://{host}/players/{mediaId}-{playerId}.html',
      '{scheme}://{host}/players/{mediaId}-{playerId}.js',
      '{scheme}://{host}/previews/{mediaId}-{playerId}',
      '{scheme}://{host}/res/scraper/embed/?jwplayer_video_url={scriptOrigin}/players/{mediaId}-{playerId}.js',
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

// An embed keeps no parameter or fragment its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const jwplayer = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
