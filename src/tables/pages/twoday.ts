import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'

export const hosts = { tenant: ['twoday.net'] }

const pages = urlRows([
  { key: 'topic', main: '{scheme}://{blog}.{domain}/topics/{topic}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const twoday = definePageUrls(pages, { hosts, lenient: { textCase: true } })
