import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.loomji.fr', 'loomji.fr'] }

// The national code of a commune, whose second character is a letter in Corsica, as `2B072`.
const communeIdRegex = /^\d[\dab]\d{3}$/i

export const checks = { communeId: communeIdRegex }

// The page of a commune holds its name and its code, and its feed only the code, so the feed gives
// no page. Nor does the feed of the site, whose path is that of every feed. The page of a
// department holds no code.
const pages = urlRows([
  {
    key: 'region',
    main: '{scheme}://www.loomji.fr/region/{region}/',
    aliases: [
      '{scheme}://www.loomji.fr/region/{region}{/tail*}',
      '{scheme}://www.loomji.fr/rss/?region={region}',
    ],
  },
  {
    key: 'department',
    main: '{scheme}://www.loomji.fr/departement/{department}/',
    aliases: ['{scheme}://www.loomji.fr/departement/{department}{/tail*}'],
  },
  {
    key: 'commune',
    main: '{scheme}://www.loomji.fr/{commune}-{communeId}/',
    aliases: ['{scheme}://www.loomji.fr/{commune}-{communeId}{/tail*}'],
  },
  {
    key: 'site',
    main: '{scheme}://www.loomji.fr/',
  },
])

export const loomji = definePageUrls(pages, { checks, lenient: { trailingSlash: true } })
