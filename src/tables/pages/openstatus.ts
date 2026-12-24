import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

// stpg.dev is OpenStatus's short domain, and serves every status page under the same slug.
export const hosts = { tenant: ['openstatus.dev', 'stpg.dev'] }

// A status page links its summary endpoint at the root of its own origin, and takes its preview
// image from the hosted service, named by the page's slug.
const pages = urlRows([
  { key: 'summary', main: '{scheme}://{host}/api/status/summary.json' },
  { key: 'preview', main: '{scheme}://www.openstatus.dev/api/og/page?slug={slug}' },
])

export const openstatus = definePageUrls(pages, {
  hosts,
  lenient: { textCase: true, trailingSlash: true },
})
