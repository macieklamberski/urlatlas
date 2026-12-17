import { isLocale } from 'trousse'
import { definePageUrls } from '../utils/pages.js'
import { urlRows } from '../utils/rows.js'

export const hosts = { exact: ['rss.com', 'www.rss.com'] }

// A page also sits under a locale, as /es/podcasts/ and /it/podcasts/.
const pages = urlRows([
  { key: 'podcast', main: '{scheme}://rss.com/podcasts/{show}{/tail*}' },
  {
    key: 'podcast',
    main: '{scheme}://rss.com/{locale}/podcasts/{show}{/tail*}',
    checks: { locale: isLocale },
  },
])

export const rssCom = definePageUrls(pages, { lenient: { textCase: true } })
