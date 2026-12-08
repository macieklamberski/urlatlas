import { isLocale } from 'trousse'
import { defineNestedEmbedUrls } from '../utils/embeds.js'
import { embedRows, urlRows } from '../utils/rows.js'

const checks = { language: isLocale }

// The share snippet frames `/embeds/{language}/{id}`, and the language picks the version the
// player shows. The program's page names the same program, and the retired guide route answers 301
// onto it. The program's config URL on `api.arte.tv` names the program under every config version.
// The route words answer 404 in capitals.
const embeds = embedRows([
  {
    key: 'program',
    main: 'https://www.arte.tv/embeds/{language}/{id}',
    aliases: [
      'https://www.arte.tv/{language}/videos/{id}/{slug}/',
      'https://www.arte.tv/guide/{language}/{id}/{slug}',
      'https://api.arte.tv/api/player/{version}/config/{language}/{id}',
    ],
    page: 'https://www.arte.tv/{language}/videos/{id}/',
  },
])

// The retired players took the config URL in `json_url`, under `/player/{playerVersion}/` or no
// version, as `index.html` or `index.php`. The versioned ones answer 301 onto the unversioned one.
const wrappers = urlRows([
  {
    key: 'player',
    main: 'https://www.arte.tv/player/index.{extension}{?json_url}',
    aliases: ['https://www.arte.tv/player/{playerVersion}/index.{extension}{?json_url}'],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const arte = defineNestedEmbedUrls({
  param: 'json_url',
  wrappers,
  embeds,
  options: embedOptions,
})
