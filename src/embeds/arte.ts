import { isLocale } from 'trousse'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

const checks = { language: isLocale }

// The share snippet frames `/embeds/{language}/{id}`, and the language picks the version the
// player shows. The program's page names the same program, and the retired guide route answers 301
// onto it. The program's config URL on `api.arte.tv` names the program under every config version.
// The retired players took that URL in `json_url`, plain or with a query of its own, under
// `/player/{playerVersion}/` or no version, as `index.html` or `index.php`. The versioned ones
// answer 301 onto the unversioned one. The route words answer 404 in capitals.
const embeds = embedRows([
  {
    key: 'program',
    main: 'https://www.arte.tv/embeds/{language}/{id}',
    aliases: [
      'https://www.arte.tv/{language}/videos/{id}/{slug}/',
      'https://www.arte.tv/guide/{language}/{id}/{slug}',
      'https://api.arte.tv/api/player/{version}/config/{language}/{id}',
      'https://www.arte.tv/player/{playerVersion}/index.{extension}?json_url=https://api.arte.tv/api/player/{version}/config/{language}/{id}?{configQuery}',
      'https://www.arte.tv/player/{playerVersion}/index.{extension}?json_url=https://api.arte.tv/api/player/{version}/config/{language}/{id}',
      'https://www.arte.tv/player/index.{extension}?json_url=https://api.arte.tv/api/player/{version}/config/{language}/{id}?{configQuery}',
      'https://www.arte.tv/player/index.{extension}?json_url=https://api.arte.tv/api/player/{version}/config/{language}/{id}',
    ],
    page: 'https://www.arte.tv/{language}/videos/{id}/',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const arte = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
