import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { uuidRegex } from '../../utils/urls.js'

export const hosts = { exact: ['art19.com', 'www.art19.com'] }

// A show page also answers under the show's uuid, and rss.art19.com serves a feed only under the
// slug, which the page alone names.
const isPageSlug = (value: string): boolean => {
  return !uuidRegex.test(value)
}

const pages = urlRows([
  {
    key: 'show',
    main: '{scheme}://art19.com/shows/{slug}{/tail*}',
    aliases: ['{scheme}://rss.art19.com/{slug}'],
    checks: { slug: isPageSlug },
  },
])

export const art19 = definePageUrls(pages, { lenient: { textCase: true } })
