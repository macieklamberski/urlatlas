import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { exact: ['www.courtlistener.com'] }

const isDocketSlug = (value: string): boolean => {
  return value !== 'feed'
}

const checks = { slug: isDocketSlug }

// The feed of a docket leaves out the case name, and the site opens the docket under any name. A
// court has no page, so its feeds read as the home page.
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
    key: 'docket',
    main: '{scheme}://www.courtlistener.com/docket/{docketId}/_/',
    aliases: ['{scheme}://www.courtlistener.com/docket/{docketId}/feed/'],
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
