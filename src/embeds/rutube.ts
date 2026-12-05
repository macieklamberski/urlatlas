import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { hexRegex } from '../utils/urls.js'

// A video id is a uuid with its dashes stripped, and the player still plays the all-digit ids it
// issued before.
const checks = { id: hexRegex }

// The parameters a player keeps: the access key a private video plays only with, and where it
// starts and stops.
const playerQuery = '{?p,t,stopTime}'
// The same parameters behind the `pl_video` a row writes itself.
const playerAltQuery = '{&p,t,stopTime}'

// The player answers the same shell for any id, and the video API names the id. The player reads
// its id off the last segment, so the private route plays the same video. `/video/embed/`,
// `/embed/` and the playlist route answer 301 onto the player, and so do `www` and an uppercase
// route. A video's page, and a private video's page with its key, name the same video.
const embeds = pageRows([
  {
    key: 'video',
    main: `https://rutube.ru/play/embed/{id}${playerQuery}`,
    aliases: [
      `https://rutube.ru/play/embed/private/{id}${playerQuery}`,
      `https://rutube.ru/video/embed/{id}${playerQuery}`,
      `https://rutube.ru/embed/{id}${playerQuery}`,
      `https://rutube.ru/pl/?pl_video={id}${playerAltQuery}`,
      `https://rutube.ru/video/private/{id}/${playerQuery}`,
      `https://rutube.ru/video/{id}/${playerQuery}`,
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const rutube = /* @__PURE__ */ defineTable(embeds, embedOptions)
