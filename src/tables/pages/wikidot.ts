import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['wikidot.com'] }

// A thread page names its thread and a forum category page its category, after any title slug. A
// site on its own domain is read under its origin.
const pages = urlRows([
  {
    key: 'thread',
    main: '{scheme}://{host}/forum/t-{threadId}{/tail*}',
    checks: { threadId: digitsRegex },
  },
  {
    key: 'category',
    main: '{scheme}://{host}/forum/c-{categoryId}{/tail*}',
    checks: { categoryId: digitsRegex },
  },
  { key: 'site', main: '{scheme}://{host}{/tail*}' },
])

export const wikidot = definePageUrls(pages, { hosts, lenient: { textCase: true } })
