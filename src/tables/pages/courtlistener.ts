import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.courtlistener.com'] }

const isDocketSlug = (value: string): boolean => {
  return value !== 'feed'
}

const checks = { slug: isDocketSlug }

// A docket page needs a slug, which the feed of a docket leaves out, and a court has no page, so
// every feed reads as the home page.
const pages = urlRows([
  {
    key: 'docket',
    main: '{scheme}://www.courtlistener.com/docket/{docketId}/{slug}/',
    aliases: [
      '{scheme}://www.courtlistener.com/docket/{docketId}/{entry}/{slug}/',
      '{scheme}://www.courtlistener.com/docket/{docketId}/{entry}/{attachment}/{slug}/',
    ],
  },
  {
    key: 'home',
    main: '{scheme}://www.courtlistener.com/',
    aliases: ['{scheme}://www.courtlistener.com{/tail*}'],
  },
])

export const courtlistener = definePageUrls(pages, {
  checks,
  lenient: { trailingSlash: true },
})
