import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['geoblog.pl'] }

export const checks = { tripId: digitsRegex }

// A trip page and an entry page each carry their id behind the route, under any slug.
const pages = urlRows([
  { key: 'trip', main: '{scheme}://{host}/podroz/{tripId}{/tail*}' },
  {
    key: 'entry',
    main: '{scheme}://{host}/wpis/{entryId}{/tail*}',
    checks: { entryId: digitsRegex },
  },
])

export const geoblog = definePageUrls(pages, { hosts, checks, lenient: { textCase: true } })
