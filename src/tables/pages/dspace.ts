import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { hexOrHyphenRegex } from '../../utils/urls.js'

// The Angular UI names a collection or community by its id, which is hex digits and hyphens.
// Every other page is the site's.
const pages = urlRows([
  // The JSPUI of DSpace 4 to 6 links this stylesheet under its install path from every page.
  { key: 'asset', main: '{scheme}://{host}{/base*}/static/css/bootstrap/dspace-theme.css' },
  {
    key: 'collection',
    main: '{scheme}://{host}{/base*}/collections/{uuid}{/tail*}',
    checks: { uuid: hexOrHyphenRegex },
  },
  {
    key: 'community',
    main: '{scheme}://{host}{/base*}/communities/{uuid}{/tail*}',
    checks: { uuid: hexOrHyphenRegex },
  },
  { key: 'home', main: '{scheme}://{host}{/base*}{/tail*}' },
])

export const dspace = definePageUrls(pages, { lenient: { textCase: true } })
