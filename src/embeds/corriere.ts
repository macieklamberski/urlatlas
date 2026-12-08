import { defineNestedEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'
import { hexOrHyphenRegex } from '../utils/urls.js'

// The retired players named a video by its feed on the widget host. The regional
// `video.corrieredelmezzogiorno.corriere.it` keeps videos of its own, which `video.corriere.it`
// answers with 404, so its rows write `video.corriere.it` alone.
const hosts = { subdomain: ['corriereobjects.it'] }

// A video is a uuid, or a number on the oldest ones, so a section or a slug of a page reads as no
// video.
const checks = { id: hexOrHyphenRegex }

// `/x/{id}` and the player's route in capitals answer 301 onto the video's page, whose last
// segment is the video. The player answers 404 with a trailing slash.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://video.corriere.it/video-embed/{id}',
    aliases: [
      'https://video.corriere.it/x/{id}',
      '{scheme}://{host}/widget/content/video/rss/video_{id}.rss',
      'https://video.corriere.it{/path*}/{id}',
    ],
    page: 'https://video.corriere.it/x/{id}',
  },
])

// The retired frame `/widget/players/` names the video by its feed in `videoId`, on any of the
// widget hosts.
const wrappers = urlRows([
  { key: 'frame', main: 'https://video.corriere.it/widget/players/{player}{?videoId}' },
])

const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true },
}

export const corriere = defineNestedEmbedUrls({
  param: 'videoId',
  wrappers,
  embeds,
  options: embedOptions,
})
