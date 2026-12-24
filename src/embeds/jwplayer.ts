import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// Penske Media's sites name their JW Player host alike.
const penskeHostRegex = /^video-cdn\.(?:deadline|hollywoodlife|indiewire|tvline|variety)\.com$/

// Bits on the Run, JW Player's former name, served the same player routes on its own host, and
// its media and player ids play on `cdn.jwplayer.com`. A publisher points a host of its own at
// JW Player's by CNAME, and it answers the same ids, most over http only, since the certificate
// names JW Player's hosts. Some no longer resolve, and their media still play.
const embedHosts = {
  exact: [
    'cdn.jwplayer.com',
    'content.jwplatform.com',
    'content.bitsontherun.com',
    'jw.www.salon.com', // Salon
    'medien.starseed.tv', // Starseed TV
    penskeHostRegex,
    'player.tekvizyonpc.com', // Tekvizyon PC
    'video.firstam.tv', // Firstam
    'video.rollingstone.com', // Rolling Stone
    'video.thegrio.com', // TheGrio
  ],
}

// The first hyphen ends the media id and starts the player id.
const mediaIdRegex = /^[^-]+$/

// A JW Player media id is 8 characters. Thrasher's frame also takes a 32-character Ooyala id under
// `ooyalaId` and maps it to a JW media id on its own server, so only the length tells them apart.
const thrasherMediaIdRegex = /^[^-]{8}$/

const checks = { mediaId: mediaIdRegex }

// The player plays a media or a playlist under one id grammar, and answers 404 for an unknown
// one. The player id picks the publisher's saved player, whose config decides ads and autostart,
// so it is kept. A player id left empty answers 404, where the default player plays. The preview
// page, the loader script and the retired Flash player name the same player. The setup script
// names the media through the media API or a retired playlist feed, and `jwpsrv.com/feed/` answers
// 404 for ids the player plays.
const embeds = embedRows([
  {
    key: 'media',
    main: 'https://cdn.jwplayer.com/players/{mediaId}-{playerId}.html',
    aliases: [
      '{scheme}://{host}/players/{mediaId}-{playerId}.html',
      '{scheme}://{host}/players/{mediaId}-{playerId}.js',
      '{scheme}://{host}/players/{mediaId}-{playerId}.swf',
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
  // Thrasher Magazine's frame plays a JW media id in Thrasher's saved player, `kojh3gD4`. Its
  // `VideoId` frame plays nothing.
  {
    key: 'media',
    variant: 'thrasher',
    main: 'https://cdn.jwplayer.com/players/{mediaId}-kojh3gD4.html',
    aliases: [
      '{scheme}://www.thrashermagazine.com/Embed.php?jwId={mediaId}',
      '{scheme}://www.thrashermagazine.com/Embed.php?ooyalaId={mediaId}',
    ],
    checks: { mediaId: thrasherMediaIdRegex },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { textCase: true },
}

export const jwplayer = defineEmbedUrls(embeds, embedOptions)
