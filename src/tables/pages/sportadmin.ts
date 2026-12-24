import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['web.sportadmin.se'] }

// The app and the web layout.
const layoutRegex = /^(?:app|web)$/i

export const checks = { sectionId: digitsRegex }

// The link to a page's other layout names its section. The new template keeps the section in the
// url on any path, and its home page is the root.
const pages = urlRows([
  {
    key: 'layout',
    main: '{scheme}://{host}/?SID={sectionId}&platform={layout}',
    checks: { layout: layoutRegex },
  },
  { key: 'section', main: '{scheme}://{host}{/tail*}?SID={sectionId}' },
  { key: 'home', main: '{scheme}://{host}' },
  { key: 'club', main: '{scheme}://{host}{/tail*}' },
])

export const sportadmin = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
