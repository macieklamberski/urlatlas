import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'

// The players read on every CNN host, and the Flash player and its loader script on Turner's CDN.
const hosts = { subdomain: ['cnn.com', 'cnn.io', 'cdn.turner.com'] }

// A video is the path of its page, `{section}/{yyyy}/{mm}/{dd}/{slug}.cnn`. The suffix keeps out
// the other Turner properties on the same CDN, whose ids are numbers.
const pathChecks = { id: /^(?:[^/?#]+\/)+\d{4}\/\d{2}\/\d{2}\/[^/?#]+\.cnn$/i }

// A video of the current site is `me` and hex digits, an id that names no page.
const mediaChecks = { id: /^me[0-9a-f]+$/ }

// The fave player answers 200 for any video, and 404 at `/v1/fav` with no slash or in capitals.
// `customer`, `edition` and `env` pick the player's settings, written as CNN's snippet writes
// them. The 2014 frame names the video in its fragment and the 2008 one in `vid`, behind
// `/video/`. `stellarUri` names the video's record, and the player loads no video without it. The
// Flash player names it in `videoId`, and the 2009 loader script in `vid`. An id of the current
// site is read and built only with its record, and a page path with or without it.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://fave.api.cnn.io/v1/fav/?video={id}&customer=cnn&edition=domestic&env=prod&stellarUri={stellarUri}{&stellarSite}',
    aliases: [
      '{scheme}://{host}/v1/fav/?video={id}&edition={edition}&stellarUri={stellarUri}{&stellarSite}',
      '{scheme}://{host}/v1/fav/?video={id}&stellarUri={stellarUri}{&stellarSite}',
    ],
    checks: mediaChecks,
  },
  {
    key: 'video',
    main: 'https://fave.api.cnn.io/v1/fav/?video={id}&customer=cnn&edition=domestic&env=prod&stellarUri={stellarUri}{&stellarSite}',
    aliases: [
      '{scheme}://{host}/v1/fav/?video={id}&edition={edition}&stellarUri={stellarUri}{&stellarSite}',
      '{scheme}://{host}/v1/fav/?video={id}&stellarUri={stellarUri}{&stellarSite}',
    ],
    page: { main: 'https://www.cnn.com/videos/{+id}' },
    checks: pathChecks,
  },
  {
    key: 'video',
    main: 'https://fave.api.cnn.io/v1/fav/?video={id}&customer=cnn&edition=domestic&env=prod',
    aliases: [
      '{scheme}://{host}/v1/fav/?video={id}&edition={edition}',
      '{scheme}://{host}/v1/fav/?video={id}',
      '{scheme}://{host}/video/api/embed.html#/video/{+id}',
      '{scheme}://{host}/video/savp/evp/?vid=/video/{id}',
      '{scheme}://{host}/cnn/.element/apps/cvp/{+player}.swf?videoId={id}',
      '{scheme}://{host}/cnn/.element/js/{+version}/video/evp/module.js?vid=/video/{id}',
      '{scheme}://{host}/videos/{+id}',
    ],
    page: { main: 'https://www.cnn.com/videos/{+id}' },
    checks: pathChecks,
  },
])

const embedOptions = {
  hosts,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const cnn = defineEmbedUrls(embeds, embedOptions)
