import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['cargocollective.com'], tenant: ['cargo.site'] }

// cargocollective.com redirects its own pages to cargo.site.
const pages = urlRows([
  {
    key: 'home',
    main: '{scheme}://cargo.site/',
    aliases: [
      '{scheme}://cargo.site{/tail*}',
      '{scheme}://cargocollective.com/',
      '{scheme}://cargocollective.com/gallery',
      '{scheme}://cargocollective.com/gallery/rss',
    ],
  },
  {
    key: 'user',
    main: '{scheme}://cargocollective.com/{user}',
    aliases: [
      '{scheme}://cargocollective.com/rss/{user}',
      '{scheme}://cargocollective.com/feed-rss.php?url={user}',
      '{scheme}://cargocollective.com/{user}{/tail*}',
    ],
  },
  {
    key: 'site',
    main: '{scheme}://{site}.cargo.site/',
    aliases: ['{scheme}://{site}.cargo.site{/tail*}'],
  },
])

export const cargo = definePageUrls(pages, {
  lenient: { trailingSlash: true, valueCase: ['user'] },
})
