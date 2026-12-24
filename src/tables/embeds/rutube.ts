import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { hexRegex } from '../../utils/urls.js'

// A video id is a uuid with its dashes stripped, and the player still plays the all-digit ids it
// issued before.
const checks = { id: hexRegex }

// Where a player starts and stops.
const playerQuery = '{?t,stopTime}'
// The same parameters behind the `pl_video` a row writes itself.
const playerAltQuery = '{&t,stopTime}'
// The access key a private video plays only with, then where it starts and stops.
const privateQuery = '?p={p}{&t,stopTime}'

// The player answers the same shell for any id, and the video API names the id. The player reads
// its id off the last segment, so the private route plays the same video. `/video/embed/`,
// `/embed/` and the playlist route answer 301 onto the player, and so do `www` and an uppercase
// route. A video's page, and a private video's page with its key, name the same video. The private
// row names no page, since a private video's page carries its key.
const embeds = embedRows([
  {
    key: 'video',
    main: `https://rutube.ru/play/embed/{id}${privateQuery}`,
    aliases: [
      `https://rutube.ru/play/embed/private/{id}${privateQuery}`,
      `https://rutube.ru/video/embed/{id}${privateQuery}`,
      `https://rutube.ru/embed/{id}${privateQuery}`,
      'https://rutube.ru/pl/?pl_video={id}&p={p}{&t,stopTime}',
      `https://rutube.ru/video/private/{id}/${privateQuery}`,
      `https://rutube.ru/video/{id}/${privateQuery}`,
    ],
  },
  {
    key: 'video',
    main: `https://rutube.ru/play/embed/{id}${playerQuery}`,
    aliases: [
      `https://rutube.ru/play/embed/private/{id}${playerQuery}`,
      `https://rutube.ru/video/embed/{id}${playerQuery}`,
      `https://rutube.ru/embed/{id}${playerQuery}`,
      `https://rutube.ru/pl/?pl_video={id}${playerAltQuery}`,
      `https://rutube.ru/video/private/{id}/${playerQuery}`,
      // The Flash player and its old host, which answers 301 onto it, take the same id.
      'https://rutube.ru/player.swf?hash={id}',
      'https://video.rutube.ru/{id}',
    ],
    page: { main: 'https://rutube.ru/video/{id}/' },
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const rutube = defineEmbedUrls(embeds, embedOptions)
